import UIKit
import Capacitor
import LocalAuthentication
import UserNotifications
import WidgetKit
import StoreKit
import SwiftUI
import AppIntents
import Speech
import AVFoundation

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = NativoViewController() // barra de abas e botões do iOS por cima das telas (Nativo, no fim deste arquivo)
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
        if let item = connectionOptions.shortcutItem { Nativo.atalho(item.type) } // abriu por um atalho do ícone
    }

    // atalho do ícone (segurar o app na tela inicial) com o app já aberto
    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        Nativo.atalho(shortcutItem.type)
        completionHandler(true)
    }

    func sceneDidEnterBackground(_ scene: UIScene) { Nativo.plugin?.fala?.para(); Nativo.foiProFundo() }
    func sceneWillEnterForeground(_ scene: UIScene) { Nativo.voltou() }
    func sceneDidBecomeActive(_ scene: UIScene) { Nativo.compartilhouSeHouver() }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

// MARK: - Nativo: barra de abas, botões do topo, voltar com gesto, vibração, trava, atalhos, compartilhar, widget e lembretes.
// O lado web é src/app/nativo.js: ele manda o estado da tela e recebe os toques ("toque"), que clicam nos botões HTML de sempre.
// Fica neste arquivo para não precisar mexer no projeto do Xcode. A ponte com as extensões (widget e Compartilhar) é o App Group.

enum Nativo {
    static let grupo = "group.br.com.cifrao.app"
    static weak var plugin: NativoPlugin?
    static var atalhoPendente: String?
    static var travado = false
    static var travaLigada: Bool { UserDefaults.standard.bool(forKey: "travaLigada") }

    // atalho do ícone (Novo gasto, Nova entrada, Investir, Assistente) vira o evento "atalho" com a ação
    static func atalho(_ tipo: String) {
        if let p = plugin, p.hasListeners("atalho") { p.notifyListeners("atalho", data: ["acao": tipo]) } else { atalhoPendente = tipo }
    }

    // ao sair: se a trava está ligada, cobre a tela (aparece desfocada na troca de apps) e pede o rosto ao voltar
    static func foiProFundo() {
        guard travaLigada else { return }
        travado = true
        DispatchQueue.main.async { plugin?.tela?.mostraCapa() }
    }

    static func voltou() {
        guard travado else { return }
        plugin?.notifyListeners("travar", data: [:])
    }

    // o que outro app compartilhou (extensão Compartilhar) chega quando o Cifrão volta a ficar ativo
    static func compartilhouSeHouver() {
        guard let p = plugin, p.hasListeners("compartilhou"), let o = lerCompartilhado() else { return }
        p.notifyListeners("compartilhou", data: o)
    }

    // lê e apaga o compartilhamento guardado no App Group; arquivo vira base64 (como o Android)
    static func lerCompartilhado() -> [String: Any]? {
        guard let g = UserDefaults(suiteName: grupo), let d = g.dictionary(forKey: "compartilhado") else { return nil }
        g.removeObject(forKey: "compartilhado")
        if d["tipo"] as? String == "arquivo", let dir = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: grupo), let nomeArq = d["arquivo"] as? String {
            let url = dir.appendingPathComponent(nomeArq)
            guard let bytes = try? Data(contentsOf: url) else { return ["erro": "abrir"] }
            try? FileManager.default.removeItem(at: url)
            return ["tipo": "arquivo", "nome": d["nome"] as? String ?? "arquivo", "mime": d["mime"] as? String ?? "", "base64": bytes.base64EncodedString()]
        }
        return d
    }

    // dados do widget: o app manda o que cabe no mês (ou {ok: false} ao sair da conta) e o widget se redesenha
    static func gravarWidget(_ d: [String: Any]) {
        guard let g = UserDefaults(suiteName: grupo) else { return }
        if let bytes = try? JSONSerialization.data(withJSONObject: d) { g.set(bytes, forKey: "widget") }
        WidgetCenter.shared.reloadAllTimelines()
    }
}

class NativoViewController: CAPBridgeViewController, UITabBarDelegate {
    private let plugin = NativoPlugin()
    private let barra = UITabBar()
    private let botoes = UIStackView()
    private var abas: [[String: Any]] = []
    private var meio = false
    private let capa = UIVisualEffectView(effect: UIBlurEffect(style: .systemMaterial))

    // a marca atrás da câmera: o print não mostra a ilha nem o recorte, então o que está desenhado bem atrás deles só aparece no print.
    // Um desenho por forma (scripts/marca-print.js), no lugar exato da câmera de cada modelo. Ilhas: medidas pela Apple, lidas nos simuladores (UIScreen._exclusionArea);
    // recortes: a menor largura e altura conhecidas do vidro. Modelo fora da lista (ou zoom da tela ligado) fica sem marca, para ela nunca vazar.
    // Conferido em tests/print.test.js. Colunas: modelos, largura da tela, câmera (de cima, largura, altura) e o desenho
    private static let cameras: [(String, CGFloat, CGFloat, CGFloat, CGFloat, String)] = [
        ("15,2 15,4 16,1 17,3", 393, 11.333, 125, 36.667, "Ilha"),
        ("15,3 15,5 16,2 17,4", 430, 11.333, 125, 36.667, "Ilha"),
        ("17,1 18,1 18,3", 402, 14, 125, 36.667, "Ilha"),
        ("17,2 18,2", 440, 14, 125, 36.667, "Ilha"),
        ("18,4", 420, 20, 125, 36.667, "Ilha"),
        ("19,2", 402, 14, 94.667, 36.667, "IlhaCurta"),
        ("19,3", 440, 14, 94.667, 36.667, "IlhaCurta"),
        ("14,2 14,5 14,7 17,5 18,5", 390, 0, 160, 32, "Recorte"),
        ("14,3 14,8", 428, 0, 160, 32, "Recorte"),
        ("14,4", 375, 0, 160, 32, "Recorte"),
        ("10,3 10,6 11,2 12,3 13,1", 375, 0, 209, 30, "RecorteLargo"),
        ("11,4 11,6 11,8 12,1 12,5", 414, 0, 209, 30, "RecorteLargo"),
        ("13,2 13,3", 390, 0, 210, 32, "RecorteLargo"),
        ("13,4", 428, 0, 210, 32, "RecorteLargo"),
    ]
    private static let camera: (String, CGFloat, CGFloat, CGFloat, CGFloat, String)? = {
        var s = utsname(); uname(&s)
        let nome = ProcessInfo.processInfo.environment["SIMULATOR_MODEL_IDENTIFIER"] ?? withUnsafeBytes(of: &s.machine) { String(decoding: $0.prefix { $0 != 0 }, as: UTF8.self) }
        return cameras.first { $0.0.split(separator: " ").contains { nome == "iPhone\($0)" } }
    }()
    // onde a Ilha Dinâmica está (de cima, largura, altura), para as cenas do app nascerem dela (src/app/ilha.js). Com o zoom da tela ligado, a mesma ilha em outra escala;
    // iPhone que ainda não está na tabela: a ilha fica 48 pontos acima do fim da área segura em todos os modelos até hoje. Sem ilha, nada
    func ilha() -> [String: Any] {
        let v = view.bounds; guard v.height > v.width else { return [:] }
        if let (_, tela, y, l, a, _) = NativoViewController.camera { guard y > 0 else { return [:] }; let k = v.width / tela; return ["y": y * k, "l": l * k, "a": a * k] }
        let alto = view.safeAreaInsets.top; guard UIDevice.current.userInterfaceIdiom == .phone, alto >= 59 else { return [:] }
        return ["y": alto - 48, "l": 125, "a": 36.667]
    }

    // o print sem valores (src/app/ilha-mais.js): uma cópia parada da tela fica por cima enquanto a página é refeita com os valores escondidos e fotografada
    private var gelo: UIView?
    func congela() {
        degela(); guard let g = view.snapshotView(afterScreenUpdates: false) else { return }
        g.frame = view.bounds; view.addSubview(g); gelo = g
        DispatchQueue.main.asyncAfter(deadline: .now() + 6) { [weak self, weak g] in if let g = g, self?.gelo === g { self?.degela() } } // se a página travar, a tela não fica presa
    }
    func degela() { gelo?.removeFromSuperview(); gelo = nil }
    private let marca = UIImageView()
    private var marcaCores: [CGColor]? // cor do tema de quem usa (nativo.js); nil = o azul oficial, que já vem pronto na imagem

    func corDaMarca(_ cores: [String]) {
        let c = cores.compactMap { UInt32($0.dropFirst(), radix: 16) }.map { UIColor(red: CGFloat($0 >> 16 & 255) / 255, green: CGFloat($0 >> 8 & 255) / 255, blue: CGFloat($0 & 255) / 255, alpha: 1).cgColor }
        marcaCores = c.count == 2 ? c : nil; marcaPinta()
    }

    private func marcaPinta() {
        guard let nome = NativoViewController.camera?.5, let oficial = UIImage(named: "Marca" + nome) else { return }
        guard let cores = marcaCores as CFArray?, let desenho = UIImage(named: "Marca" + nome + "Cor"), let g = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: cores, locations: [0, 1]) else { marca.image = oficial; return }
        marca.image = UIGraphicsImageRenderer(size: desenho.size).image { c in
            c.cgContext.drawLinearGradient(g, start: .zero, end: CGPoint(x: 0, y: desenho.size.height), options: [])
            desenho.draw(at: .zero)
        }
    }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        marcaNoPrint()
    }

    private func marcaNoPrint() {
        guard let (_, tela, y, l, a, _) = NativoViewController.camera, view.bounds.width == tela, view.bounds.height > tela else { marca.removeFromSuperview(); return }
        if marca.superview == nil {
            marcaPinta(); marca.contentMode = .scaleAspectFill; marca.clipsToBounds = true; marca.isUserInteractionEnabled = false; marca.isAccessibilityElement = false
            marca.layer.zPosition = 1000; view.addSubview(marca)
        }
        if y > 0 { // ilha: a mesma cápsula, 2 pixels para dentro em toda a volta
            marca.frame = CGRect(x: (tela - l) / 2, y: y, width: l, height: a).insetBy(dx: 2 / 3, dy: 2 / 3); marca.layer.cornerRadius = marca.frame.height / 2
        } else { // recorte: colado na borda, só com os cantos de baixo redondos
            marca.frame = CGRect(x: (tela - l) / 2 + 5, y: 0, width: l - 10, height: a - 3); marca.layer.cornerRadius = 18; marca.layer.maskedCorners = [.layerMinXMaxYCorner, .layerMaxXMaxYCorner]
        }
    }

    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(plugin)
        plugin.tela = self
        Nativo.plugin = plugin
        webView?.allowsBackForwardNavigationGestures = true // voltar deslizando da borda (as telas do app usam pushState)

        barra.delegate = self
        barra.isHidden = true
        barra.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(barra)
        botoes.axis = .horizontal; botoes.spacing = 10
        botoes.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(botoes)
        NSLayoutConstraint.activate([
            barra.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            barra.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            barra.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            botoes.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 8),
            botoes.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -16),
        ])

        capa.frame = view.bounds; capa.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        if Nativo.travaLigada { Nativo.travado = true; mostraCapa() } // abriu com a trava: a capa cobre até o Cifrão desenhar a senha ou a digital
        #if DEBUG
        // só no build de teste: "-vitrineWidget" mostra os tamanhos do widget com dados de exemplo (prints do CI)
        // "-compraTeste" põe uma compra na Ilha Dinâmica, como faz a automação Transação
        if #available(iOS 17.0, *), ProcessInfo.processInfo.arguments.contains("-compraTeste") {
            Task {
                try? await Task.sleep(for: .seconds(4))
                await CompraNaIlha.nova(valor: 18.9, loja: "Padaria Real", cartao: "Nubank")
                if #available(iOS 18.0, *) { // e, depois, a conversa por voz com uma fala de mentira
                    try? await Task.sleep(for: .seconds(6))
                    await CompraNaIlha.encerrar()
                    VozPonte.ouvir = { sai in
                        for (i, t) in ["Posso", "Posso gastar R$ 200", "Posso gastar R$ 200 no jantar?"].enumerated() { DispatchQueue.main.asyncAfter(deadline: .now() + Double(i + 1)) { sai(["tipo": "texto", "texto": t]); if i == 2 { sai(["tipo": "fim"]) } } }
                        return nil
                    }
                    await VozNaIlha.comeca()
                }
            }
        }
        if ProcessInfo.processInfo.arguments.contains("-vitrineWidget") {
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
                let h = UIHostingController(rootView: VitrineWidget())
                h.modalPresentationStyle = .fullScreen
                self.present(h, animated: false)
            }
        }
        #endif
    }

    // a capa some quando o Cifrão já desenhou a trava (travaPronta) ou quando o cliente passou (travaLiberada)
    func mostraCapa() { capa.frame = view.bounds; if capa.superview == nil { view.addSubview(capa) } }
    func tiraCapa() { capa.removeFromSuperview() }

    // estado vindo do nativo.js
    func aplicar(_ st: [String: Any]) {
        abas = st["abas"] as? [[String: Any]] ?? []
        meio = st["meio"] as? Bool ?? false
        var itens: [UITabBarItem] = abas.enumerated().map { i, a in
            let it = UITabBarItem(title: a["l"] as? String, image: UIImage(systemName: a["ic"] as? String ?? "circle.fill"), tag: i)
            return it
        }
        if meio && itens.count == 4 { itens.insert(UITabBarItem(title: "Cifrão", image: UIImage(systemName: "sparkles"), tag: -1), at: 2) }
        if barra.items?.map({ $0.title ?? "" }) != itens.map({ $0.title ?? "" }) { barra.setItems(itens, animated: false) }
        let sel = st["sel"] as? String ?? ""
        barra.selectedItem = barra.items?.first { $0.tag >= 0 && $0.tag < abas.count && (abas[$0.tag]["k"] as? String) == sel }
        barra.isHidden = !(st["barra"] as? Bool ?? false)

        botoes.arrangedSubviews.forEach { $0.removeFromSuperview() }
        for (i, b) in (st["botoes"] as? [[String: Any]] ?? []).enumerated() {
            let bt = UIButton(configuration: NativoViewController.estiloBotao())
            bt.configuration?.image = UIImage(systemName: b["ic"] as? String ?? "circle")
            bt.accessibilityLabel = b["rot"] as? String
            bt.tag = i
            bt.addTarget(self, action: #selector(tocouBotao(_:)), for: .touchUpInside)
            bt.widthAnchor.constraint(equalToConstant: 44).isActive = true
            bt.heightAnchor.constraint(equalToConstant: 44).isActive = true
            botoes.addArrangedSubview(bt)
        }
    }

    static func estiloBotao() -> UIButton.Configuration {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) { return .glass() } // vidro do iOS 26 (Liquid Glass)
        #endif
        var c = UIButton.Configuration.gray(); c.cornerStyle = .capsule; return c
    }

    func tabBar(_ tabBar: UITabBar, didSelect item: UITabBarItem) {
        if item.tag == -1 { plugin.toque(["tipo": "meio"]); return }
        guard item.tag < abas.count, let k = abas[item.tag]["k"] as? String else { return }
        plugin.toque(["tipo": "aba", "k": k])
    }

    @objc func tocouBotao(_ b: UIButton) { plugin.toque(["tipo": "botao", "i": b.tag]) }
}

@objc(NativoPlugin)
class NativoPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "NativoPlugin"
    let jsName = "Nativo"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "estado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "vibrar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "lembretes", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "travaEstado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "travaPronta", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "marca", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ilha", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "congela", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "degela", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "fotografa", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "compras", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "travaLiberada", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "travaConfig", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "desbloquear", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "biometriaDisponivel", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "widget", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "compartilhado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "atalhoPendente", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "icone", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "avaliar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ajustes", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "permissao", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ouvir", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pararOuvir", returnType: CAPPluginReturnPromise),
    ]
    weak var tela: NativoViewController?

    func toque(_ d: [String: Any]) { notifyListeners("toque", data: d) }

    @objc func estado(_ call: CAPPluginCall) {
        let st = call.options as? [String: Any] ?? [:]
        DispatchQueue.main.async { self.tela?.aplicar(st); call.resolve() }
    }

    @objc func vibrar(_ call: CAPPluginCall) {
        let forca = call.getString("forca")
        DispatchQueue.main.async {
            if forca == "selecao" { UISelectionFeedbackGenerator().selectionChanged() } // o "tic" das abas e seletores do iOS
            else { UIImpactFeedbackGenerator(style: forca == "media" ? .medium : .light).impactOccurred() }
            call.resolve()
        }
    }

    // ---- permissões: a tela do Cifrão nos Ajustes do iPhone e o estado de cada uma
    @objc func ajustes(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let url = URL(string: UIApplication.openSettingsURLString) else { call.reject("não deu para abrir os Ajustes"); return }
            UIApplication.shared.open(url) { ok in if ok { call.resolve() } else { call.reject("não deu para abrir os Ajustes") } }
        }
    }

    // qual: "microfone" (com o reconhecimento de fala) ou "avisos". Com pede, o iPhone pergunta (se ainda puder).
    // Devolve granted, denied ou prompt, os nomes do navegador; falta: "fala" quando só o reconhecimento de fala foi recusado
    @objc func permissao(_ call: CAPPluginCall) {
        let pede = call.getBool("pede", false)
        if call.getString("qual") == "avisos" {
            let c = UNUserNotificationCenter.current()
            let diz = { c.getNotificationSettings { s in
                call.resolve(["estado": s.authorizationStatus == .notDetermined ? "prompt" : s.authorizationStatus == .denied ? "denied" : "granted"])
            } }
            if pede { c.requestAuthorization(options: [.alert, .sound, .badge]) { _, _ in diz() } } else { diz() }
            return
        }
        if pede { Fala.pede { call.resolve($0) } } else { call.resolve(Fala.estado()) }
    }

    // ---- fala para texto (Fala, abaixo): o app usa como o SpeechRecognition do navegador (FalaNativa, em microfone.js)
    var fala: Fala?
    private var falaPedida = 0 // some se a pessoa saiu enquanto o iPhone perguntava

    @objc func ouvir(_ call: CAPPluginCall) {
        let id = call.getInt("id", 0), lang = call.getString("lang", "pt-BR")
        DispatchQueue.main.async {
            self.falaPedida = id
            Fala.pede { e in
                guard e["estado"] as? String == "granted" else {
                    call.reject("microfone recusado", e["falta"] as? String == "fala" ? "service-not-allowed" : "not-allowed"); return
                }
                guard self.falaPedida == id else { call.resolve(); return }
                self.fala?.cancela()
                let f = Fala(id: id) { [weak self] d in self?.notifyListeners("voz", data: d) }
                if let erro = f.comeca(lang) { self.fala = nil; call.reject("não deu para ouvir", erro) } else { self.fala = f; call.resolve() }
            }
        }
    }

    @objc func pararOuvir(_ call: CAPPluginCall) {
        let id = call.getInt("id", 0), cancela = call.getBool("cancela", false)
        DispatchQueue.main.async {
            if self.falaPedida == id { self.falaPedida = 0 }
            if let f = self.fala, f.id == id { if cancela { f.cancela() } else { f.para() } }
            call.resolve()
        }
    }

    // a janela de estrelas da própria Apple, por cima do app (ela decide se aparece: no máximo 3 vezes por ano)
    @objc func avaliar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let cena = self.tela?.view.window?.windowScene { SKStoreReviewController.requestReview(in: cena) }
            call.resolve()
        }
    }

    // trava com o Cifrão: o app pergunta se está travado ao carregar; a capa cobre até o Cifrão desenhar a tela dele
    @objc func travaEstado(_ call: CAPPluginCall) {
        call.resolve(["travado": Nativo.travado])
    }

    // a marca dos prints na cor do tema: duas cores (de cima e de baixo) ou nenhuma, para o azul oficial
    @objc func marca(_ call: CAPPluginCall) {
        let cores = [call.getString("a"), call.getString("b")].compactMap { $0 }
        DispatchQueue.main.async { self.tela?.corDaMarca(cores); call.resolve() }
    }

    // Ilha Dinâmica: o lugar dela na tela e se este iPhone mostra a compra nela (iOS 17)
    @objc func ilha(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            var r = self.tela?.ilha() ?? [:]
            if #available(iOS 17.0, *) { r["compra"] = true }
            call.resolve(r)
        }
    }

    // a pessoa tirou um print: o app oferece a mesma tela sem os valores (o sistema avisa, mas a foto dela não chega aqui)
    override func load() {
        NotificationCenter.default.addObserver(forName: UIApplication.userDidTakeScreenshotNotification, object: nil, queue: .main) { [weak self] _ in self?.notifyListeners("print", data: [:]) }
    }
    @objc func congela(_ call: CAPPluginCall) { DispatchQueue.main.async { self.tela?.congela(); call.resolve() } }
    @objc func degela(_ call: CAPPluginCall) { DispatchQueue.main.async { self.tela?.degela(); call.resolve() } }
    @objc func fotografa(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let w = self.bridge?.webView else { return call.resolve() }
            w.takeSnapshot(with: nil) { img, _ in call.resolve(["img": img?.pngData()?.base64EncodedString() ?? ""]) }
        }
    }

    // compras vistas pela automação Transação com o app fechado (CifraoIlha.swift): entrega a fila e tira a compra da ilha, porque agora ela está no app
    @objc func compras(_ call: CAPPluginCall) {
        let itens = Compras.tirar()
        if #available(iOS 17.0, *), !itens.isEmpty { Task { await CompraNaIlha.encerrar() } }
        var r: [String: Any] = ["itens": itens]
        if call.getBool("pergunta") == true { r["pergunta"] = Compras.pergunta() ?? "" } // a pergunta falada fora do app, quando a pessoa toca na resposta
        call.resolve(r)
    }

    @objc func travaPronta(_ call: CAPPluginCall) {
        DispatchQueue.main.async { self.tela?.tiraCapa(); call.resolve() }
    }

    // a senha de 4 números acertou (ou o cliente passou pela digital/senha do celular): destrava
    @objc func travaLiberada(_ call: CAPPluginCall) {
        Nativo.travado = false
        DispatchQueue.main.async { self.tela?.tiraCapa(); call.resolve() }
    }

    // proteção escolhida no app: o iPhone só guarda se está ligada (a trava em si é desenhada pelo app)
    @objc func travaConfig(_ call: CAPPluginCall) {
        UserDefaults.standard.set(call.getBool("ligada", false), forKey: "travaLigada")
        call.resolve()
    }

    // digital, rosto ou senha do aparelho (o iPhone mostra a sua tela de Face ID / Touch ID / código)
    @objc func desbloquear(_ call: CAPPluginCall) {
        LAContext().evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "Abrir o Cifrão") { ok, _ in
            DispatchQueue.main.async { call.resolve(["ok": ok]) }
        }
    }

    // dá para usar o aparelho? dedo = Touch ID ou Face ID; tipo "face" ou "digital" para o texto da tela
    @objc func biometriaDisponivel(_ call: CAPPluginCall) {
        let ctx = LAContext()
        let ok = ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil)
        var erro: NSError?
        let dedo = ctx.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &erro)
        let tipo = ctx.biometryType == .faceID ? "face" : (dedo ? "digital" : "")
        // tem o leitor, mas a pessoa recusou o Face ID para o Cifrão: só os Ajustes resolvem
        call.resolve(["ok": ok, "dedo": dedo, "tipo": tipo, "negado": !dedo && ctx.biometryType == .faceID && (erro as? LAError)?.code == .biometryNotAvailable])
    }

    // ícone da tela inicial: id vazio = o principal (AppIcon); outro = o conjunto Icone<Id> do Assets.xcassets
    // (entra no app por ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS). Sem id só diz qual está valendo.
    @objc func icone(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let app = UIApplication.shared
            let atual = { () -> String in let n = app.alternateIconName ?? ""; return n.hasPrefix("Icone") ? String(n.dropFirst(5)).lowercased() : "" }
            guard let id = call.getString("id") else { call.resolve(["atual": atual()]); return }
            guard app.supportsAlternateIcons else { call.reject("este aparelho não troca o ícone"); return }
            let nome: String? = id.isEmpty ? nil : "Icone" + id.prefix(1).uppercased() + id.dropFirst()
            if app.alternateIconName == nome { call.resolve(["atual": atual()]); return }
            app.setAlternateIconName(nome) { erro in
                DispatchQueue.main.async { if let e = erro { call.reject(e.localizedDescription) } else { call.resolve(["atual": atual()]) } }
            }
        }
    }

    // dados do widget da tela inicial (ver CifraoWidget/CifraoWidget.swift)
    @objc func widget(_ call: CAPPluginCall) {
        Nativo.gravarWidget(call.options as? [String: Any] ?? [:])
        call.resolve()
    }

    // o que foi compartilhado para o Cifrão e ainda não entrou (texto de aviso ou arquivo)
    @objc func compartilhado(_ call: CAPPluginCall) {
        call.resolve(Nativo.lerCompartilhado() ?? [:])
    }

    // atalho do ícone que abriu o app (cold start); quando o app já estava aberto chega pelo evento "atalho"
    @objc func atalhoPendente(_ call: CAPPluginCall) {
        if let a = Nativo.atalhoPendente { Nativo.atalhoPendente = nil; call.resolve(["acao": a]) } else { call.resolve() }
    }

    // lembretes locais (sem servidor): troca todos os "contas-*" pendentes pelos recebidos
    @objc func lembretes(_ call: CAPPluginCall) {
        let itens = call.getArray("itens") as? [[String: Any]] ?? []
        let c = UNUserNotificationCenter.current()
        c.requestAuthorization(options: [.alert, .sound, .badge]) { ok, _ in
            guard ok else { call.resolve(); return }
            c.getPendingNotificationRequests { pend in
                c.removePendingNotificationRequests(withIdentifiers: pend.map(\.identifier).filter { $0.hasPrefix("contas-") })
                for it in itens {
                    guard let id = it["id"] as? String, let ms = it["quando"] as? Double else { continue }
                    let ct = UNMutableNotificationContent()
                    ct.title = it["titulo"] as? String ?? "Cifrão"; ct.body = it["corpo"] as? String ?? ""; ct.sound = .default
                    let dc = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: Date(timeIntervalSince1970: ms / 1000))
                    c.add(UNNotificationRequest(identifier: id, content: ct, trigger: UNCalendarNotificationTrigger(dateMatching: dc, repeats: false)))
                }
                call.resolve()
            }
        }
    }
}

// MARK: - Fala para texto com o reconhecimento da Apple (o WebView do iPhone recusa o SpeechRecognition). Uma instância por fala, sempre na thread principal.
// Conta ao app pelo evento "voz": inicio, som, texto (final ou não) e, por último, fim ou erro, com os nomes de erro do navegador. O som não é gravado.
extension Fala {
    private static var fora: Fala?
    // ligada pelo AppDelegate: a fala que começa fora do app (VozNaIlha, em CifraoIlha.swift)
    @MainActor static func ligaFora() {
        VozPonte.ouvir = { sai in
            guard estado()["estado"] as? String == "granted" else { return "not-allowed" }
            let f = Fala(id: -1, sai: sai)
            fora = f
            return f.comeca("pt-BR")
        }
        VozPonte.parar = { fora?.para() }
    }
}

final class Fala {
    let id: Int
    private let sai: ([String: Any]) -> Void
    private let motor = AVAudioEngine()
    private let pedido = SFSpeechAudioBufferRecognitionRequest()
    private var ouvido: SFSpeechRecognizer?
    private var tarefa: SFSpeechRecognitionTask?
    private var ult = "" // o que já foi entendido
    private var viva = true
    private var parando = false
    private var espera: DispatchWorkItem?
    private var somEm = 0.0 // só na thread do áudio
    private var antes: (AVAudioSession.Category, AVAudioSession.Mode, AVAudioSession.CategoryOptions)?
    private var vigias: [NSObjectProtocol] = []

    init(id: Int, sai: @escaping ([String: Any]) -> Void) { self.id = id; self.sai = sai }

    static func estado() -> [String: Any] {
        let mic = AVAudioSession.sharedInstance().recordPermission, fala = SFSpeechRecognizer.authorizationStatus()
        if mic == .denied { return ["estado": "denied"] }
        if fala == .denied || fala == .restricted { return ["estado": "denied", "falta": "fala"] }
        return ["estado": mic == .granted && fala == .authorized ? "granted" : "prompt"]
    }

    // pergunta o que falta: primeiro o microfone, depois o reconhecimento de fala; já respondido, o iPhone devolve na hora
    static func pede(_ fim: @escaping ([String: Any]) -> Void) {
        AVAudioSession.sharedInstance().requestRecordPermission { ok in
            guard ok else { DispatchQueue.main.async { fim(estado()) }; return }
            SFSpeechRecognizer.requestAuthorization { _ in DispatchQueue.main.async { fim(estado()) } }
        }
    }

    // devolve o erro, ou nil se já está ouvindo
    func comeca(_ lang: String) -> String? {
        guard let o = SFSpeechRecognizer(locale: Locale(identifier: lang)) else { return "language-not-supported" }
        guard o.isAvailable else { return "network" }
        ouvido = o
        let s = AVAudioSession.sharedInstance()
        antes = (s.category, s.mode, s.categoryOptions)
        do {
            try s.setCategory(.playAndRecord, mode: .default, options: [.duckOthers, .defaultToSpeaker, .allowBluetooth])
            try s.setActive(true)
        } catch { solta(); return "audio-capture" }
        let entrada = motor.inputNode, formato = entrada.outputFormat(forBus: 0)
        guard formato.sampleRate > 0, formato.channelCount > 0 else { solta(); return "audio-capture" } // sem microfone livre: installTap derrubaria o app
        pedido.shouldReportPartialResults = true
        pedido.taskHint = .dictation
        entrada.installTap(onBus: 0, bufferSize: 1024, format: formato) { [weak self] b, _ in self?.pedido.append(b); self?.mede(b) }
        motor.prepare()
        do { try motor.start() } catch { solta(); return "audio-capture" }
        tarefa = o.recognitionTask(with: pedido) { [weak self] r, e in DispatchQueue.main.async { self?.chega(r, e) } }
        // ligação, outro app no microfone ou fone que saiu: encerra com o que já ouviu
        for n in [AVAudioSession.interruptionNotification, Notification.Name.AVAudioEngineConfigurationChange] {
            vigias.append(NotificationCenter.default.addObserver(forName: n, object: n == AVAudioSession.interruptionNotification ? nil : motor, queue: .main) { [weak self] _ in self?.para() })
        }
        diz("inicio")
        aguarda(7) // ninguém falou
        return nil
    }

    // a pessoa tocou para encerrar, ficou em silêncio ou saiu do app: vale o que ela já falou
    func para() {
        guard viva, !parando else { return }
        parando = true
        motor.stop(); motor.inputNode.removeTap(onBus: 0); pedido.endAudio()
        aguarda(2.5) // o texto final costuma vir antes
    }

    // saiu da tela: joga fora, sem mais avisos
    func cancela() { guard viva else { return }; solta() }

    // a Apple não encerra sozinha no silêncio (só depois de 1 minuto): quem encerra é este relógio
    private func aguarda(_ s: Double) {
        espera?.cancel()
        let w = DispatchWorkItem { [weak self] in guard let f = self else { return }; if f.parando || f.ult.isEmpty { f.conclui("no-speech") } else { f.para() } }
        espera = w; DispatchQueue.main.asyncAfter(deadline: .now() + s, execute: w)
    }

    private func chega(_ r: SFSpeechRecognitionResult?, _ e: Error?) {
        guard viva else { return }
        if let r = r {
            let t = r.bestTranscription.formattedString
            if !t.isEmpty && t != ult { ult = t; if !r.isFinal { texto(t, false) }; if !parando { aguarda(1.8) } }
            if r.isFinal { conclui("no-speech"); return }
        }
        guard let e = e as NSError? else { return }
        // 1110: não ouviu fala; 201: Siri e Ditado desligados no iPhone; o resto quase sempre é a internet
        conclui(e.code == 1110 || parando ? "no-speech" : e.code == 201 ? "language-not-supported" : "network")
    }

    // com algo entendido, entrega; sem nada, diz o porquê
    private func conclui(_ erro: String) {
        guard viva else { return }
        solta()
        if ult.isEmpty { sai(["id": id, "tipo": "erro", "erro": erro]) } else { texto(ult, true); diz("fim") }
    }

    // fecha o microfone e devolve o som do app como estava
    private func solta() {
        viva = false
        espera?.cancel()
        vigias.forEach { NotificationCenter.default.removeObserver($0) }; vigias = []
        if motor.isRunning { motor.stop() }
        if tarefa != nil && !parando { motor.inputNode.removeTap(onBus: 0); pedido.endAudio() }
        tarefa?.cancel(); tarefa = nil
        guard let a = antes else { return }
        let s = AVAudioSession.sharedInstance()
        try? s.setActive(false, options: .notifyOthersOnDeactivation)
        try? s.setCategory(a.0, mode: a.1, options: a.2)
    }

    // som alto o bastante para ser voz: as ondas da tela sobem
    private func mede(_ b: AVAudioPCMBuffer) {
        guard let p = b.floatChannelData?[0], b.frameLength > 0 else { return }
        let agora = CACurrentMediaTime(); guard agora - somEm > 0.15 else { return }
        var soma: Float = 0; for i in 0..<Int(b.frameLength) { soma += p[i] * p[i] }
        guard sqrt(soma / Float(b.frameLength)) > 0.02 else { return }
        somEm = agora
        DispatchQueue.main.async { [weak self] in if let f = self, f.viva, !f.parando { f.diz("som") } }
    }

    private func diz(_ tipo: String) { sai(["id": id, "tipo": tipo]) }
    private func texto(_ t: String, _ fim: Bool) { sai(["id": id, "tipo": "texto", "texto": t, "final": fim]) }
}

// MARK: - Siri, Atalhos e Spotlight: "Anotar gasto no Cifrão" e companhia abrem o app na tela certa (iOS 16 ou depois)

@available(iOS 16.0, *)
struct AnotarGastoIntent: AppIntent {
    static var title: LocalizedStringResource = "Anotar gasto"
    static var description = IntentDescription("Abre o Cifrão no Novo gasto.")
    static var openAppWhenRun: Bool = true
    @MainActor func perform() async throws -> some IntentResult { Nativo.atalho("gasto"); return .result() }
}

@available(iOS 16.0, *)
struct NovaEntradaIntent: AppIntent {
    static var title: LocalizedStringResource = "Anotar entrada"
    static var description = IntentDescription("Abre o Cifrão em Nova entrada.")
    static var openAppWhenRun: Bool = true
    @MainActor func perform() async throws -> some IntentResult { Nativo.atalho("entrada"); return .result() }
}

@available(iOS 16.0, *)
struct InvestirIntent: AppIntent {
    static var title: LocalizedStringResource = "Registrar investimento"
    static var description = IntentDescription("Abre o Cifrão em Investimento.")
    static var openAppWhenRun: Bool = true
    @MainActor func perform() async throws -> some IntentResult { Nativo.atalho("investir"); return .result() }
}

@available(iOS 16.0, *)
struct AssistenteIntent: AppIntent {
    static var title: LocalizedStringResource = "Falar com o assistente"
    static var description = IntentDescription("Abre o assistente do Cifrão.")
    static var openAppWhenRun: Bool = true
    @MainActor func perform() async throws -> some IntentResult { Nativo.atalho("assistente"); return .result() }
}

@available(iOS 16.0, *)
struct CifraoAtalhos: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: AnotarGastoIntent(), phrases: ["Anotar gasto no \(.applicationName)", "Novo gasto no \(.applicationName)", "Gastei no \(.applicationName)"])
        AppShortcut(intent: NovaEntradaIntent(), phrases: ["Anotar entrada no \(.applicationName)", "Nova entrada no \(.applicationName)"])
        AppShortcut(intent: InvestirIntent(), phrases: ["Investir no \(.applicationName)", "Registrar investimento no \(.applicationName)"])
        AppShortcut(intent: PossoGastarIntent(), phrases: ["Posso gastar no \(.applicationName)", "Posso comprar no \(.applicationName)"])
        AppShortcut(intent: AssistenteIntent(), phrases: ["Abrir assistente do \(.applicationName)", "Falar com o \(.applicationName)"])
    }
}
