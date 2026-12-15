import Foundation
import JavaScriptCore

/// Roda o motor do site (engine.js + ponte.js) no JavaScriptCore. Nenhum cálculo é refeito em Swift.
final class Motor {
    static let shared = Motor()
    private let js = JSContext()!

    private init() {
        js.exceptionHandler = { _, e in print("Motor JS:", e?.toString() ?? "?") }
        for nome in ["engine", "ponte"] {
            guard let url = Bundle.main.url(forResource: nome, withExtension: "js"),
                  let src = try? String(contentsOf: url, encoding: .utf8) else { fatalError("\(nome).js fora do pacote") }
            js.evaluateScript(src, withSourceURL: url)
        }
    }

    func resumo(dados: Dados, ano: Int, mes: Int) -> Resumo? {
        var entrada = dados.bruto
        entrada["ano"] = ano; entrada["mes"] = mes
        guard let json = try? JSONSerialization.data(withJSONObject: entrada),
              let fn = js.objectForKeyedSubscript("CifraoPonte")?.objectForKeyedSubscript("resumoJSON"),
              let saida = fn.call(withArguments: [String(decoding: json, as: UTF8.self)])?.toString() else { return nil }
        return try? JSONDecoder().decode(Resumo.self, from: Data(saida.utf8))
    }
}

/// Perfil e planejamentos no mesmo formato do site ({ profile, plans: { ano: plano } }).
struct Dados {
    var bruto: [String: Any]
    var anos: [Int] { ((bruto["plans"] as? [String: Any])?.keys.compactMap { Int($0) } ?? []).sorted() }
    var nome: String { ((bruto["profile"] as? [String: Any])?["nome"] as? String) ?? "" }

    // shortcut: só os dados de demonstração do pacote; trocar pelo Supabase (supabase-swift, tabelas perfis/planos) na etapa de login
    static func demo() -> Dados {
        guard let url = Bundle.main.url(forResource: "demo", withExtension: "json"),
              let d = try? Data(contentsOf: url),
              let obj = try? JSONSerialization.jsonObject(with: d) as? [String: Any] else { return Dados(bruto: [:]) }
        return Dados(bruto: obj)
    }
}

struct Resumo: Decodable {
    struct Conta: Decodable, Identifiable { let id: String; let nome: String; let area: String; let valor: Double; let pago: Bool }
    struct Area: Decodable, Identifiable { var id: String { nome }; let nome: String; let valor: Double }
    let ok: Bool
    let mesNome: String?
    let entrou, saiu, sobrou, patrimonio, disponivel, aportado: Double?
    let contas: [Conta]?
    let areas: [Area]?
    let erro: String?
}
