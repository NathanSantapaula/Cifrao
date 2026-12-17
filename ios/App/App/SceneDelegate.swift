import UIKit
import Capacitor
import LocalAuthentication
import UserNotifications

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = NativoViewController() // barra de abas e botões do iOS por cima das telas (Nativo, no fim deste arquivo)
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

// MARK: - Nativo: barra de abas, botões do topo, voltar com gesto, vibração, Face ID e lembretes de contas.
// O lado web é src/app/nativo.js: ele manda o estado da tela e recebe os toques ("toque"), que clicam nos botões HTML de sempre.
// Fica neste arquivo para não precisar mexer no projeto do Xcode.


class NativoViewController: CAPBridgeViewController, UITabBarDelegate {
    private let plugin = NativoPlugin()
    private let barra = UITabBar()
    private let botoes = UIStackView()
    private var abas: [[String: Any]] = []
    private var meio = false
    private let capa = UIVisualEffectView(effect: UIBlurEffect(style: .systemMaterial))
    private var travado = false

    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(plugin)
        plugin.tela = self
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
        NotificationCenter.default.addObserver(self, selector: #selector(foiProFundo), name: UIApplication.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(voltou), name: UIApplication.willEnterForegroundNotification, object: nil)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        perguntarFaceId()
        if UserDefaults.standard.bool(forKey: "faceId") && !travado { travar() }
    }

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

    // Face ID: pergunta uma vez; ligado, cobre a tela ao sair do app e pede o rosto ao voltar
    private func perguntarFaceId() {
        guard UserDefaults.standard.object(forKey: "faceId") == nil, LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) else { return }
        let a = UIAlertController(title: "Proteger com Face ID?", message: "O Cifrão pede o seu rosto (ou o código do iPhone) ao abrir, para ninguém ver o seu dinheiro.", preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Agora não", style: .cancel) { _ in UserDefaults.standard.set(false, forKey: "faceId") })
        a.addAction(UIAlertAction(title: "Usar Face ID", style: .default) { _ in UserDefaults.standard.set(true, forKey: "faceId") })
        present(a, animated: true)
    }
    @objc private func foiProFundo() { if UserDefaults.standard.bool(forKey: "faceId") { travar() } }
    @objc private func voltou() { if travado { destravar() } }
    private func travar() { travado = true; capa.frame = view.bounds; view.addSubview(capa); destravar() }
    private func destravar() {
        guard UIApplication.shared.applicationState != .background else { return }
        LAContext().evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "Abrir o Cifrão") { ok, _ in
            DispatchQueue.main.async { if ok { self.travado = false; self.capa.removeFromSuperview() } }
        }
    }
}

@objc(NativoPlugin)
class NativoPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "NativoPlugin"
    let jsName = "Nativo"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "estado", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "vibrar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "lembretes", returnType: CAPPluginReturnPromise),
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
