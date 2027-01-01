import ActivityKit
import AppIntents
import SwiftUI
import WidgetKit

// A compra na Ilha Dinâmica e na tela bloqueada (iOS 17 ou depois).
// A automação "Transação" do Atalhos chama "Registrar compra" a cada pagamento com Apple Pay: o gasto entra na fila do App Group e aparece na ilha,
// com quanto ainda cabe hoje e o botão Confirmar, sem abrir o app. Ao abrir, o app lê a fila (Nativo "compras" -> nativoCompras, em nativo.js).
// Este arquivo está no app e na extensão: as ações (LiveActivityIntent) rodam no processo do app, e o desenho, na extensão.

enum Compras {
    private static let chave = "compras"
    private static var grupo: UserDefaults? { UserDefaults(suiteName: cifraoGrupo) }

    static func ler() -> [[String: Any]] { grupo?.array(forKey: chave) as? [[String: Any]] ?? [] }
    private static func gravar(_ l: [[String: Any]]) { grupo?.set(Array(l.suffix(100)), forKey: chave) }
    static func juntar(_ c: [String: Any]) { gravar(ler() + [c]) }
    static func confirmar(_ id: String) {
        gravar(ler().map { c in
            guard c["id"] as? String == id else { return c }
            var n = c; n["confirmar"] = true; return n
        })
    }
    // o app leu: a fila esvazia
    static func tirar() -> [[String: Any]] { let l = ler(); if !l.isEmpty { grupo?.removeObject(forKey: chave) }; return l }

    // "R$ 1.234,56", "R$18.90" ou "40": o último separador é o dos centavos, a não ser que venham três números depois dele
    static func valor(_ texto: String) -> Double? {
        let t = texto.filter { "0123456789,.".contains($0) }
        func so(_ s: Substring) -> String { String(s.filter { $0 != "," && $0 != "." }) }
        guard let i = t.lastIndex(where: { $0 == "," || $0 == "." }) else { return Double(t) }
        let fim = t[t.index(after: i)...]
        return fim.count == 3 ? Double(so(t[...])) : Double("\(so(t[..<i])).\(fim)")
    }

    // quanto ainda cabe hoje: a parte do dia no que resta do mês, menos o que já saiu hoje (o que o app anotou e o que está na fila)
    static func cabeHoje(_ agora: Date = Date()) -> Double? {
        guard let d = lerWidget(), d["ok"] as? Bool == true else { return nil }
        func num(_ k: String) -> Double { (d[k] as? NSNumber)?.doubleValue ?? 0 }
        let cal = Calendar.current, h = cal.dateComponents([.year, .month, .day], from: agora)
        guard num("limite") > 0, h.year == Int(num("ano")), h.month == Int(num("mes")) + 1, let dia = h.day else { return nil }
        let dias = (cal.range(of: .day, in: .month, for: agora)?.count ?? 30) - dia + 1
        var hoje = Int(num("dia")) == dia ? num("hoje") : 0
        let base = num("restante") + hoje
        var antes = 0.0
        for c in ler() {
            let v = (c["valor"] as? NSNumber)?.doubleValue ?? 0
            guard let em = (c["em"] as? NSNumber)?.doubleValue else { continue }
            let quando = Date(timeIntervalSince1970: em / 1000)
            if cal.isDate(quando, inSameDayAs: agora) { hoje += v } else if cal.isDate(quando, equalTo: agora, toGranularity: .month) { antes += v }
        }
        return ((base - antes) / Double(dias) - hoje).rounded(.down)
    }
}

func reaisCentavos(_ v: Double) -> String {
    let f = NumberFormatter()
    f.numberStyle = .currency
    f.locale = Locale(identifier: "pt_BR")
    return f.string(from: NSNumber(value: v)) ?? "R$ —"
}

@available(iOS 17.0, *)
struct CompraAtividade: ActivityAttributes {
    struct ContentState: Codable, Hashable {
        var cabe: Double?
        var confirmada = false
    }
    let id: String
    let valor: Double
    let loja: String
    let oculto: Bool // o olho do widget fechado vale aqui também
}

// MARK: - Ações

@available(iOS 17.0, *)
enum CompraErro: Error, CustomLocalizedStringResourceConvertible {
    case semValor
    var localizedStringResource: LocalizedStringResource { "O Cifrão não recebeu o valor da compra. Na automação, escolha Quantia no campo Valor." }
}

@available(iOS 17.0, *)
struct RegistrarCompraIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Registrar compra"
    static var description = IntentDescription("Anota a compra no Cifrão e mostra na tela quanto ainda cabe hoje. Use na automação Transação.")

    @Parameter(title: "Valor") var valor: String
    @Parameter(title: "Loja") var loja: String?
    @Parameter(title: "Cartão") var cartao: String?

    static var parameterSummary: some ParameterSummary { Summary("Registrar \(\.$valor) em \(\.$loja), no cartão \(\.$cartao)") }

    func perform() async throws -> some IntentResult {
        guard let v = Compras.valor(valor), v > 0 else { throw CompraErro.semValor }
        let nome = (loja ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        await CompraNaIlha.nova(valor: v, loja: nome.isEmpty ? "Compra no cartão" : nome, cartao: cartao ?? "")
        return .result()
    }
}

@available(iOS 17.0, *)
struct ConfirmarCompraIntent: LiveActivityIntent {
    static var title: LocalizedStringResource = "Confirmar compra"
    static var isDiscoverable: Bool = false

    @Parameter(title: "Compra") var compra: String

    init() {}
    init(compra: String) { self.compra = compra }

    func perform() async throws -> some IntentResult {
        Compras.confirmar(compra)
        await CompraNaIlha.confirmada(compra)
        return .result()
    }
}

@available(iOS 17.0, *)
enum CompraNaIlha {
    static func nova(valor: Double, loja: String, cartao: String) async {
        let id = UUID().uuidString, antes = Compras.cabeHoje()
        Compras.juntar(["id": id, "valor": valor, "loja": String(loja.prefix(60)), "cartao": String(cartao.prefix(60)), "em": Date().timeIntervalSince1970 * 1000])
        guard ActivityAuthorizationInfo().areActivitiesEnabled else { return } // a pessoa desligou: a compra espera no app, em A confirmar
        await encerrar() // uma por vez: a anterior continua na fila
        let a = CompraAtividade(id: id, valor: valor, loja: loja, oculto: ocultoAgora())
        guard let viva = try? Activity.request(attributes: a, content: .init(state: .init(cabe: antes), staleDate: nil), pushType: nil) else { return }
        try? await Task.sleep(for: .seconds(1)) // chega pequena; depois abre, e o número desce do que cabia para o que cabe agora
        let quanto = a.oculto ? "Compra" : reaisCentavos(valor)
        let aviso = AlertConfiguration(title: "\(quanto) em \(loja)", body: "Toque em Confirmar para anotar.", sound: .default)
        await viva.update(.init(state: .init(cabe: Compras.cabeHoje()), staleDate: nil), alertConfiguration: aviso)
    }

    static func confirmada(_ id: String) async {
        for viva in Activity<CompraAtividade>.activities where viva.attributes.id == id {
            let pronta = ActivityContent(state: CompraAtividade.ContentState(cabe: viva.content.state.cabe, confirmada: true), staleDate: nil)
            await viva.update(pronta)
            try? await Task.sleep(for: .seconds(2))
            await viva.end(pronta, dismissalPolicy: .immediate)
        }
    }

    static func encerrar() async {
        for viva in Activity<CompraAtividade>.activities { await viva.end(nil, dismissalPolicy: .immediate) }
    }
}

// MARK: - Desenho

@available(iOS 17.0, *)
private struct Rosto: View {
    let feliz: Bool
    let lado: CGFloat
    var body: some View {
        Image(feliz ? "CifIlhaFeliz" : "CifIlha").resizable().scaledToFit().frame(width: lado, height: lado)
            .id(feliz).transition(.opacity).accessibilityHidden(true)
    }
}

@available(iOS 17.0, *)
private struct Cabe: View {
    let cabe: Double?
    let oculto: Bool
    var body: some View {
        if let c = cabe {
            HStack(spacing: 4) {
                if c >= 0 {
                    Text("Ainda cabem").foregroundStyle(Marca.suave)
                    Text(oculto ? "R$ ••••" : reais(c)).bold().foregroundStyle(.white).contentTransition(.numericText(value: c))
                    Text("hoje").foregroundStyle(Marca.suave)
                } else {
                    Text(oculto ? "Passou do que cabia hoje" : "Passou \(reais(-c)) do que cabia hoje").foregroundStyle(Marca.alerta)
                }
            }
            .font(.system(size: 14, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8)
            .accessibilityElement(children: .combine)
        } else {
            Text("Confirme para anotar").font(.system(size: 14, weight: .medium)).foregroundStyle(Marca.suave).lineLimit(1)
        }
    }
}

@available(iOS 17.0, *)
private struct Confirmar: View {
    let id: String
    let pronta: Bool
    var body: some View {
        Button(intent: ConfirmarCompraIntent(compra: id)) {
            ZStack {
                Text("Confirmar").font(.system(size: 15, weight: .semibold)).opacity(pronta ? 0 : 1)
                Image(systemName: "checkmark").font(.system(size: 17, weight: .black)).opacity(pronta ? 1 : 0).scaleEffect(pronta ? 1 : 0.4)
            }
            .foregroundStyle(.white).frame(width: 116, height: 44)
            .background(Capsule().fill(LinearGradient(colors: [Color(red: 0.25, green: 0.39, blue: 1), Color(red: 0.08, green: 0.16, blue: 0.96)], startPoint: .top, endPoint: .bottom)))
            .overlay(Capsule().strokeBorder(LinearGradient(colors: [.white.opacity(0.45), .clear], startPoint: .top, endPoint: .center), lineWidth: 0.7))
        }
        .buttonStyle(.plain).disabled(pronta)
        .accessibilityLabel(pronta ? "Compra confirmada" : "Confirmar compra")
    }
}

@available(iOS 17.0, *)
private struct LojaECabe: View {
    let c: CompraAtividade
    let e: CompraAtividade.ContentState
    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(c.loja).font(.system(size: 18, weight: .bold)).foregroundStyle(.white).lineLimit(1)
            Cabe(cabe: e.cabe, oculto: c.oculto)
        }
    }
}

@available(iOS 17.0, *)
private extension CompraAtividade {
    var valorTexto: String { oculto ? "R$ ••••" : reaisCentavos(valor) }
}

@available(iOS 17.0, *)
struct CompraNaIlhaWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: CompraAtividade.self) { c in // tela bloqueada, e o aviso no alto de quem não tem a ilha
            HStack(spacing: 12) {
                Rosto(feliz: c.state.confirmada, lado: 58)
                VStack(alignment: .leading, spacing: 3) {
                    Text(c.attributes.valorTexto).font(.system(size: 24, weight: .bold)).foregroundStyle(.white).privacySensitive()
                    LojaECabe(c: c.attributes, e: c.state)
                }
                Spacer(minLength: 4)
                Confirmar(id: c.attributes.id, pronta: c.state.confirmada)
            }
            .padding(16)
            .background(Marca.fundo)
            .activityBackgroundTint(Marca.c2)
            .activitySystemActionForegroundColor(.white)
            .widgetURL(URL(string: "cifrao://abrir/confirmar"))
        } dynamicIsland: { c in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { Rosto(feliz: c.state.confirmada, lado: 52).padding(.leading, 4) }
                DynamicIslandExpandedRegion(.trailing) {
                    Text(c.attributes.valorTexto).font(.system(size: 23, weight: .bold)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.6)
                        .frame(maxHeight: .infinity).padding(.trailing, 4)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    HStack(spacing: 10) {
                        LojaECabe(c: c.attributes, e: c.state)
                        Spacer(minLength: 4)
                        Confirmar(id: c.attributes.id, pronta: c.state.confirmada)
                    }
                    .padding(.horizontal, 4).padding(.top, 6)
                }
            } compactLeading: {
                Rosto(feliz: c.state.confirmada, lado: 25)
            } compactTrailing: {
                if c.state.confirmada {
                    Image(systemName: "checkmark").font(.system(size: 15, weight: .black)).foregroundStyle(.white).accessibilityLabel("Compra confirmada")
                } else {
                    Text(c.attributes.oculto ? "R$ ••" : c.attributes.valorTexto).font(.system(size: 14, weight: .semibold)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: 76)
                }
            } minimal: {
                Rosto(feliz: c.state.confirmada, lado: 24)
            }
            .keylineTint(Marca.c4)
            .widgetURL(URL(string: "cifrao://abrir/confirmar"))
        }
    }
}
