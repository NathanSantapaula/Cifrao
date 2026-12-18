import UIKit
import UniformTypeIdentifiers

// Compartilhar para o Cifrão: texto de aviso de compra vai para "A confirmar"; arquivo (extrato, planilha) abre a importação.
// Não abre o app daqui: guarda no App Group e o Cifrão pega ao voltar a ficar ativo (Nativo.compartilhouSeHouver, SceneDelegate.swift).
class ShareViewController: UIViewController {
    private let grupo = "group.br.com.cifrao.app"
    private let limite = 8 * 1024 * 1024 // mesmo limite do Android
    private let aviso = UILabel()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .clear
        aviso.text = "Enviando para o Cifrão…"
        aviso.font = .preferredFont(forTextStyle: .headline)
        aviso.textColor = .label
        aviso.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(aviso)
        NSLayoutConstraint.activate([
            aviso.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            aviso.centerYAnchor.constraint(equalTo: view.centerYAnchor),
        ])
        processar()
    }

    private func processar() {
        guard let item = extensionContext?.inputItems.first as? NSExtensionItem, let provs = item.attachments, !provs.isEmpty else {
            return salvar(["erro": "abrir"])
        }
        let texto = UTType.plainText.identifier
        if let p = provs.first(where: { $0.hasItemConformingToTypeIdentifier(texto) || $0.hasItemConformingToTypeIdentifier(UTType.url.identifier) }) {
            p.loadItem(forTypeIdentifier: p.hasItemConformingToTypeIdentifier(texto) ? texto : UTType.url.identifier, options: nil) { obj, _ in
                let s = (obj as? String) ?? (obj as? URL)?.absoluteString ?? ""
                self.salvar(["tipo": "texto", "texto": s])
            }
            return
        }
        guard let p = provs.first(where: { $0.hasItemConformingToTypeIdentifier(UTType.data.identifier) }) else {
            return salvar(["erro": "abrir"])
        }
        p.loadFileRepresentation(forTypeIdentifier: UTType.data.identifier) { url, _ in
            guard let url = url, let dir = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: self.grupo) else {
                return self.salvar(["erro": "abrir"])
            }
            let tamanho = (try? FileManager.default.attributesOfItem(atPath: url.path)[.size] as? Int) ?? 0
            if tamanho > self.limite { return self.salvar(["erro": "grande"]) }
            let destino = dir.appendingPathComponent("compartilhado.bin") // o arquivo é copiado enquanto o sistema ainda o tem
            try? FileManager.default.removeItem(at: destino)
            do { try FileManager.default.copyItem(at: url, to: destino) } catch { return self.salvar(["erro": "abrir"]) }
            let mime = p.registeredTypeIdentifiers.compactMap { UTType($0)?.preferredMIMEType }.first ?? ""
            self.salvar(["tipo": "arquivo", "nome": url.lastPathComponent, "mime": mime, "arquivo": "compartilhado.bin"])
        }
    }

    private func salvar(_ d: [String: Any]) {
        UserDefaults(suiteName: grupo)?.set(d, forKey: "compartilhado")
        DispatchQueue.main.async {
            self.extensionContext?.completeRequest(returningItems: nil, completionHandler: nil)
        }
    }
}
