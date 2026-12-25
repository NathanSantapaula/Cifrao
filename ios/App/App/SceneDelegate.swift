import UIKit
import Capacitor
import LocalAuthentication
import UserNotifications
import WidgetKit
import StoreKit
import SwiftUI
import AppIntents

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

    func sceneDidEnterBackground(_ scene: UIScene) { Nativo.foiProFundo() }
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
        CAPPluginMethod(name: "travaLiberada", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "travaConfig", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "desbloquear", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "biometriaDisponivel", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "widget", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "compartilhado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "atalhoPendente", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "icone", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "avaliar", returnType: CAPPluginReturnPromise),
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
        let dedo = ctx.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: nil)
        let tipo = ctx.biometryType == .faceID ? "face" : (dedo ? "digital" : "")
        call.resolve(["ok": ok, "dedo": dedo, "tipo": tipo])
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
        AppShortcut(intent: AssistenteIntent(), phrases: ["Abrir assistente do \(.applicationName)", "Falar com o \(.applicationName)"])
    }
}

// MARK: - Siri e Atalhos: "Anotar gasto no Cifrão" abre o app no Novo gasto (mesmo caminho do atalho do ícone)
@available(iOS 16.0, *)
struct AnotarGastoIntent: AppIntent {
    static var title: LocalizedStringResource = "Anotar gasto"
    static var description = IntentDescription("Abre o Cifrão no formulário de novo gasto.")
    static var openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        Nativo.atalho("gasto")
        return .result()
    }
}

@available(iOS 16.0, *)
struct CifraoAtalhos: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: AnotarGastoIntent(),
                    phrases: ["Anotar gasto no \(.applicationName)", "Novo gasto no \(.applicationName)"],
                    shortTitle: "Anotar gasto",
                    systemImageName: "plus.circle.fill")
    }
}
