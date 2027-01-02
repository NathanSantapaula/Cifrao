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

    // o que resta do mês (sem o que já saiu hoje), quantos dias faltam contando hoje e quanto já saiu hoje: o que o app anotou e o que está na fila
    private static func mes(_ agora: Date) -> (resta: Double, dias: Int, hoje: Double)? {
        guard let d = lerWidget(), d["ok"] as? Bool == true else { return nil }
        func num(_ k: String) -> Double { (d[k] as? NSNumber)?.doubleValue ?? 0 }
        let cal = Calendar.current, h = cal.dateComponents([.year, .month, .day], from: agora)
        guard num("limite") > 0, h.year == Int(num("ano")), h.month == Int(num("mes")) + 1, let dia = h.day else { return nil }
        let dias = (cal.range(of: .day, in: .month, for: agora)?.count ?? 30) - dia + 1
        var hoje = Int(num("dia")) == dia ? num("hoje") : 0
        var resta = num("restante") + hoje
        for c in ler() {
            let v = (c["valor"] as? NSNumber)?.doubleValue ?? 0
            guard let em = (c["em"] as? NSNumber)?.doubleValue else { continue }
            let quando = Date(timeIntervalSince1970: em / 1000)
            if cal.isDate(quando, inSameDayAs: agora) { hoje += v } else if cal.isDate(quando, equalTo: agora, toGranularity: .month) { resta -= v }
        }
        return (resta, dias, hoje)
    }

    // quanto ainda cabe hoje: a parte do dia no que resta do mês, menos o que já saiu hoje
    static func cabeHoje(_ agora: Date = Date()) -> Double? { hoje(agora).map { $0.cabe.rounded(.down) } }

    // o tanque do dia, a mesma conta de E.hojeCabe (engine.js, testada): a parte de hoje, o que ainda cabe dela e como fica amanhã
    struct Hoje { let dia: Double; let cabe: Double; let gasto: Double; let amanha: Double?; var nivel: Double { dia > 0 ? min(1, max(0, cabe / dia)) : 0 } }
    static func hoje(_ agora: Date = Date()) -> Hoje? {
        guard let m = mes(agora) else { return nil }
        let dia = max(0, m.resta) / Double(m.dias)
        return Hoje(dia: dia, cabe: dia - m.hoje, gasto: m.hoje, amanha: m.dias > 1 ? max(0, m.resta - m.hoje) / Double(m.dias - 1) : nil)
    }

    // a mesma conta de E.possoGastar (engine.js, testada): o preço em dias e quanto fica por dia a partir de amanhã
    struct Posso { let titulo: String; let sub: String; let pe: String; let dias: Int; let custa: Int; let nao: Bool }
    static func posso(_ v: Double, _ agora: Date = Date()) -> Posso? {
        guard v > 0, let m = mes(agora) else { return nil }
        let r = m.resta - m.hoje, d = m.dias
        if v > r { return Posso(titulo: "Passa do limite do mês.", sub: "São \(reais(v - max(0, r))) a mais do que resta", pe: "Os dias que faltam ficariam sem nada", dias: d, custa: d, nao: true) }
        let x = v / (r / Double(d)), custa = min(d, max(1, Int(x.rounded()))), fica = reais((r - v) / Double(max(1, d - 1)))
        let titulo = x <= 1 ? "Pode. Cabe no dia de hoje." : x <= Double(d) * 0.25 ? "Pode, com folga." : v <= r / 2 || d <= 3 ? "Pode. Cabe no mês." : "Pode, mas aperta."
        return Posso(titulo: titulo, sub: x <= 1 ? "Não mexe nos outros dias" : "Custa \(custa) dos \(d) dias que faltam",
                     pe: d == 1 ? "Ainda ficam \(fica) hoje" : "Ficam \(fica) por dia a partir de amanhã", dias: d, custa: x <= 1 ? 0 : custa, nao: false)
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
        var nivel: Double? // a água do tanque, de 0 a 1 (sem limite do mês, não há tanque)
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
        if #available(iOS 18.0, *) { await VozNaIlha.confirmada(compra) }
        await CompraNaIlha.confirmada(compra)
        return .result()
    }
}

@available(iOS 17.0, *)
enum CompraNaIlha {
    static func nova(valor: Double, loja: String, cartao: String) async {
        let id = UUID().uuidString, antes = Compras.hoje()
        Compras.juntar(["id": id, "valor": valor, "loja": String(loja.prefix(60)), "cartao": String(cartao.prefix(60)), "em": Date().timeIntervalSince1970 * 1000])
        WidgetCenter.shared.reloadTimelines(ofKind: "CifraoHoje") // o tanque da tela inicial baixa junto
        guard ActivityAuthorizationInfo().areActivitiesEnabled else { return } // a pessoa desligou: a compra espera no app, em A confirmar
        await encerrar() // uma por vez: a anterior continua na fila
        let a = CompraAtividade(id: id, valor: valor, loja: loja, oculto: ocultoAgora())
        guard let viva = try? Activity.request(attributes: a, content: .init(state: .init(cabe: antes?.cabe.rounded(.down), nivel: antes?.nivel), staleDate: nil), pushType: nil) else { return }
        try? await Task.sleep(for: .seconds(1)) // chega pequena; depois abre, e o número desce do que cabia para o que cabe agora
        let quanto = a.oculto ? "Compra" : reaisCentavos(valor)
        let aviso = AlertConfiguration(title: "\(quanto) em \(loja)", body: "Toque em Confirmar para anotar.", sound: .default)
        await viva.update(.init(state: .init(cabe: Compras.cabeHoje(), nivel: Compras.hoje()?.nivel), staleDate: nil), alertConfiguration: aviso)
    }

    static func confirmada(_ id: String) async {
        for viva in Activity<CompraAtividade>.activities where viva.attributes.id == id {
            let pronta = ActivityContent(state: CompraAtividade.ContentState(cabe: viva.content.state.cabe, nivel: viva.content.state.nivel, confirmada: true), staleDate: nil)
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
            .background(Mar(nivel: c.state.nivel))
            .activityBackgroundTint(Marca.c1)
            .activitySystemActionForegroundColor(.white)
            .widgetURL(URL(string: "cifrao://abrir/confirmar"))
        } dynamicIsland: { c in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { Rosto(feliz: c.state.confirmada, lado: 52).padding(.leading, 18) }
                DynamicIslandExpandedRegion(.trailing) {
                    Text(c.attributes.valorTexto).font(.system(size: 23, weight: .bold)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.6)
                        .frame(maxHeight: .infinity).padding(.trailing, 20)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    HStack(spacing: 10) {
                        LojaECabe(c: c.attributes, e: c.state)
                        Spacer(minLength: 4)
                        Confirmar(id: c.attributes.id, pronta: c.state.confirmada)
                    }
                    .padding(.horizontal, 20).padding(.top, 10).padding(.bottom, 16)
                    .background(alignment: .bottom) { Mar(nivel: c.state.nivel, ceu: false).frame(height: 96).mask(LinearGradient(colors: [.clear, .black], startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.3))) }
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
            .contentMargins([.leading, .trailing, .bottom], 0, for: .expanded)
            .keylineTint(Marca.c4)
            .widgetURL(URL(string: "cifrao://abrir/confirmar"))
        }
    }
}

// MARK: - Posso? ("Posso gastar no Cifrão?" na Siri, no Atalhos ou no Botão de Ação): a resposta vem no cartão do próprio iPhone, sem abrir o app

@available(iOS 16.0, *)
struct PossoGastarIntent: AppIntent {
    static var title: LocalizedStringResource = "Posso gastar?"
    static var description = IntentDescription("Diz se a compra cabe no mês e quantos dias ela custa.")

    @Parameter(title: "Valor", requestValueDialog: "Quanto você quer gastar?") var valor: Double

    func perform() async throws -> some IntentResult & ProvidesDialog & ShowsSnippetView {
        guard let p = Compras.posso(valor) else {
            return .result(dialog: "Defina o limite do mês no Cifrão para eu responder.", view: PossoCartao(p: nil))
        }
        return .result(dialog: ocultoAgora() ? "\(p.titulo)" : "\(p.titulo) \(p.sub).", view: PossoCartao(p: p))
    }
}

@available(iOS 16.0, *)
private struct PossoCartao: View {
    let p: Compras.Posso?
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 12) {
                Image("CifIlha").resizable().scaledToFit().frame(width: 52, height: 52).accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 2) {
                    Text(p?.titulo ?? "Falta o limite do mês.").font(.system(size: 20, weight: .bold)).foregroundColor(.white)
                    Text(ocultoAgora() ? "Valores escondidos" : p?.sub ?? "Abra o Cifrão e escolha quanto quer gastar").font(.system(size: 14)).foregroundColor(Marca.suave)
                }
            }
            if let p = p {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 4), count: p.dias > 16 ? (p.dias + 1) / 2 : p.dias), spacing: 5) {
                    ForEach(0..<p.dias, id: \.self) { i in
                        let foi = i >= p.dias - p.custa
                        Circle().fill(foi ? AnyShapeStyle(Color.white.opacity(0.12)) : AnyShapeStyle(LinearGradient(colors: [.white, Color(red: 0.73, green: 0.77, blue: 0.96)], startPoint: .topLeading, endPoint: .bottomTrailing))).frame(maxWidth: 17, maxHeight: 17).aspectRatio(1, contentMode: .fit)
                    }
                }
                .accessibilityHidden(true)
                Text(ocultoAgora() ? " " : p.pe).font(.system(size: 14, weight: .medium)).foregroundColor(.white)
            }
        }
        .padding(18).frame(maxWidth: .infinity, alignment: .leading).background(Marca.fundo)
    }
}

// MARK: - O tanque do dia: quanto ainda cabe hoje no limite do mês, com o Cifrão boiando. Na ilha, atrás da compra; na tela inicial, o widget CifraoHoje

// a superfície da água; `nivel` e `fase` mudam juntos, e o sistema anima de um ao outro
private struct Agua: Shape {
    var nivel: Double
    var fase: Double
    var animatableData: AnimatablePair<Double, Double> {
        get { .init(nivel, fase) }
        set { nivel = newValue.first; fase = newValue.second }
    }
    func path(in r: CGRect) -> Path {
        var p = Path()
        let y = r.maxY - r.height * nivel
        p.move(to: CGPoint(x: r.minX, y: r.maxY))
        for i in 0...48 {
            let k = Double(i) / 48
            p.addLine(to: CGPoint(x: r.minX + r.width * k, y: y + 4 * (sin(k * 8 + fase) * 0.65 + sin(k * 17 - fase * 1.4) * 0.35)))
        }
        p.addLine(to: CGPoint(x: r.maxX, y: r.maxY))
        p.closeSubpath()
        return p
    }
}

// nivel nil = sem limite do mês: fica o fundo da marca. Com `boia`, ele flutua à direita; `teto` é até onde a água sobe (0 a 1)
struct Mar: View {
    let nivel: Double?
    var boia = false
    var ceu = true
    var teto = 0.62
    var body: some View {
        if let v = nivel {
            GeometryReader { g in
                let n = 0.1 + v * (teto - 0.1), fase = v * 9, lado = min(74, g.size.height * 0.46)
                ZStack(alignment: .topLeading) {
                    if ceu { LinearGradient(colors: [Marca.c1, Marca.c2], startPoint: .top, endPoint: .bottom) }
                    Agua(nivel: n + 0.05, fase: fase + 2).fill(Marca.c4.opacity(0.4))
                    if boia {
                        Image("CifIlha").resizable().scaledToFit().frame(width: lado, height: lado).rotationEffect(.degrees(sin(fase) * 7))
                            .offset(x: g.size.width - lado - 14, y: g.size.height * (1 - n) - lado * 0.72).accessibilityHidden(true)
                    }
                    Agua(nivel: n, fase: fase).fill(LinearGradient(colors: [Color(red: 0.25, green: 0.41, blue: 1).opacity(0.74), Color(red: 0.08, green: 0.16, blue: 0.96).opacity(0.94), Color(red: 0.03, green: 0.07, blue: 0.5)], startPoint: UnitPoint(x: 0.5, y: 1 - n), endPoint: .bottom))
                    Agua(nivel: n, fase: fase).stroke(Color.white.opacity(0.5), lineWidth: 1)
                }
            }
        } else if ceu { Marca.fundo }
    }
}

struct HojeEntrada: TimelineEntry {
    let date: Date
    let hoje: Compras.Hoje?
    let oculto: Bool
}

struct HojeProvedor: TimelineProvider {
    private func entrada(_ d: Date) -> HojeEntrada { HojeEntrada(date: d, hoje: Compras.hoje(d), oculto: ocultoAgora()) }
    func placeholder(in context: Context) -> HojeEntrada { HojeEntrada(date: Date(), hoje: .init(dia: 120, cabe: 84, gasto: 36, amanha: 122), oculto: false) }
    func getSnapshot(in context: Context, completion: @escaping (HojeEntrada) -> Void) { completion(context.isPreview ? placeholder(in: context) : entrada(Date())) }
    // agora e as próximas três meias-noites: o tanque enche de novo sozinho, com a parte nova do dia, mesmo sem abrir o app
    func getTimeline(in context: Context, completion: @escaping (Timeline<HojeEntrada>) -> Void) {
        let agora = Date(), cal = Calendar.current, zero = cal.startOfDay(for: agora)
        completion(Timeline(entries: [entrada(agora)] + (1...3).compactMap { cal.date(byAdding: .day, value: $0, to: zero) }.map { entrada($0) }, policy: .atEnd))
    }
}

struct HojeVista: View {
    @Environment(\.widgetFamily) private var familia
    let e: HojeEntrada
    private var titulo: String { guard let h = e.hoje else { return "Para gastar hoje" }; return h.cabe < 0 ? "Passou do dia" : "Para gastar hoje" }
    private var valor: String { guard let h = e.hoje else { return "Abra o Cifrão" }; return e.oculto ? "R$ ••••" : reais(abs(h.cabe).rounded(.down)) }
    private var pe: String {
        guard let h = e.hoje else { return "Defina o limite do mês para ver o seu dia" }
        guard let a = h.amanha else { return "É o último dia do mês" }
        return e.oculto ? "Dentro do limite do mês" : "Parando aqui, amanhã são \(reais(a.rounded(.down)))"
    }
    var body: some View {
        let texto = VStack(alignment: .leading, spacing: 1) {
            Text(titulo).font(.system(size: 13, weight: .semibold)).foregroundColor(.white.opacity(0.88)).lineLimit(1).minimumScaleFactor(0.8)
            Text(valor).font(.system(size: familia == .systemSmall ? 28 : 34, weight: .bold)).foregroundColor(.white).lineLimit(1).minimumScaleFactor(0.5)
            if familia != .systemSmall || e.hoje == nil { Text(pe).font(.system(size: 13, weight: .medium)).foregroundColor(.white.opacity(0.88)).lineLimit(2) }
            Spacer(minLength: 0)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .widgetURL(URL(string: "cifrao://abrir/inicio"))
        if #available(iOS 17.0, *) {
            texto.containerBackground(for: .widget) { Mar(nivel: e.hoje?.nivel, boia: true, teto: 0.5) }
        } else {
            texto.padding(16).background(Mar(nivel: e.hoje?.nivel, boia: true, teto: 0.5))
        }
    }
}

struct CifraoHoje: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "CifraoHoje", provider: HojeProvedor()) { HojeVista(e: $0) }
            .configurationDisplayName("Tanque do dia")
            .description("O limite do mês, um dia de cada vez: a água baixa a cada gasto e enche de novo à meia-noite.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}

// MARK: - Falar com o Cifrão sem abrir o app (iOS 18): pelo Botão de Ação, pela Central de Controle ou pelo Atalhos. Dentro do app vale o ditado de sempre
// A Apple só deixa gravar fora do app com uma atividade ao vivo ligada o tempo todo: por isso a ilha abre antes do microfone.
// Quem ouve é a classe Fala (SceneDelegate.swift), ligada aqui pelo AppDelegate; a extensão só desenha.

enum VozPonte {
    @MainActor static var ouvir: ((@escaping ([String: Any]) -> Void) -> String?)? // começa; devolve o erro, ou nil se já está ouvindo
    @MainActor static var parar: (() -> Void)?
}

struct VozResposta: Codable, Hashable { var titulo: String; var sub: String; var nivel: Double?; var compra: String?; var confirmada = false; var abre = false }

extension Compras {
    // o que dá para responder aqui, sem internet: posso gastar?, quanto cabe hoje? e "gastei 30 no mercado". O resto segue para a conversa, no app
    static func responde(_ fala: String) -> VozResposta {
        let n = fala.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: Locale(identifier: "pt_BR")).lowercased(), oc = ocultoAgora()
        func tem(_ r: String) -> Bool { n.range(of: "\\b(\(r))\\b", options: .regularExpression) != nil }
        var v: Double?
        if let r = n.range(of: "\\d[\\d.]*(,\\d{1,2})?( mil\\b)?", options: .regularExpression) {
            let t = String(n[r]); v = valor(t).map { t.hasSuffix("mil") ? $0 * 1000 : $0 }
        }
        if let v = v, v > 0, v < 1_000_000 {
            if tem("gastei|paguei|comprei") {
                let id = UUID().uuidString
                var loja = "Gasto por voz"
                if let r = fala.range(of: "\\s(no|na|em|com|de)\\s+(?!\\d)", options: [.regularExpression, .caseInsensitive]) { loja = String(fala[r.upperBound...]).trimmingCharacters(in: .whitespacesAndNewlines.union(.punctuationCharacters)) }
                loja = loja.isEmpty ? "Gasto por voz" : loja.prefix(1).uppercased() + loja.dropFirst().prefix(59)
                juntar(["id": id, "valor": v, "loja": loja, "cartao": "", "em": Date().timeIntervalSince1970 * 1000])
                WidgetCenter.shared.reloadTimelines(ofKind: "CifraoHoje")
                let h = hoje()
                return VozResposta(titulo: "\(reaisCentavos(v)), \(loja)", sub: h == nil || oc ? "Confirme para anotar" : h!.cabe < 0 ? "Passou \(reais(-h!.cabe)) do dia" : "Ainda cabem \(reais(h!.cabe.rounded(.down))) hoje", nivel: h?.nivel, compra: id)
            }
            if tem("posso|podemos|consigo|cabe|da pra|da para"), let p = posso(v) { return VozResposta(titulo: p.titulo, sub: oc ? "Valores escondidos" : p.sub, nivel: hoje()?.nivel) }
        }
        if v == nil, tem("quanto"), tem("gastar|cabe|sobra|resta"), !tem("semana|ano|investir"), let h = hoje() {
            return VozResposta(titulo: oc ? "R$ •••• para hoje" : h.cabe < 0 ? "Passou \(reais(-h.cabe)) do dia" : "\(reais(h.cabe.rounded(.down))) para hoje",
                               sub: oc || h.amanha == nil ? "Dentro do limite do mês" : "Parando aqui, amanhã são \(reais(h.amanha!.rounded(.down)))", nivel: h.nivel)
        }
        UserDefaults(suiteName: cifraoGrupo)?.set(String(fala.prefix(300)), forKey: "pergunta")
        return VozResposta(titulo: "Toque e eu respondo", sub: fala, nivel: nil, abre: true)
    }
    static func pergunta() -> String? { // a que ficou para a conversa (cifrao://abrir/perguntar)
        let g = UserDefaults(suiteName: cifraoGrupo), p = g?.string(forKey: "pergunta")
        g?.removeObject(forKey: "pergunta")
        return p
    }
}

@available(iOS 18.0, *)
struct VozAtividade: ActivityAttributes {
    struct ContentState: Codable, Hashable { var texto = ""; var onda = 0.0; var fala = false; var r: VozResposta? }
}

@available(iOS 18.0, *)
struct OuvirIntent: AudioRecordingIntent, LiveActivityIntent {
    static var title: LocalizedStringResource = "Falar com o Cifrão"
    static var description = IntentDescription("Pergunte se pode gastar ou conte um gasto, sem abrir o app.")

    @MainActor func perform() async throws -> some IntentResult {
        if VozNaIlha.ouvindo { VozPonte.parar?(); return .result() } // o segundo toque encerra a fala
        await VozNaIlha.comeca()
        return .result()
    }
}

@available(iOS 18.0, *)
@MainActor
enum VozNaIlha {
    static var ouvindo = false

    static func comeca() async {
        for a in Activity<VozAtividade>.activities { await a.end(nil, dismissalPolicy: .immediate) }
        guard let viva = try? Activity.request(attributes: VozAtividade(), content: .init(state: .init(), staleDate: nil), pushType: nil) else { return }
        ouvindo = true
        defer { ouvindo = false }
        let (fila, sai) = AsyncStream<[String: String]>.makeStream()
        var erro: String? = "sem-app"
        if let ouvir = VozPonte.ouvir {
            erro = ouvir { e in
                let tipo = e["tipo"] as? String ?? ""
                sai.yield(["tipo": tipo, "texto": e["texto"] as? String ?? ""])
                if tipo == "fim" || tipo == "erro" { sai.finish() }
            }
        }
        guard erro == nil else { // sem permissão ou com o microfone ocupado: o app resolve
            await mostra(viva, VozResposta(titulo: "Não estou te ouvindo", sub: "Toque para abrir e liberar o microfone", nivel: nil, abre: true))
            return
        }
        await viva.update(.init(state: .init(), staleDate: nil), alertConfiguration: .init(title: "Fala que eu escuto", body: "O Cifrão está ouvindo.", sound: .default)) // abre a ilha
        var s = VozAtividade.ContentState(), ultima = Date.distantPast
        for await e in fila {
            if e["tipo"] == "texto" { s.texto = e["texto"] ?? "" } else if e["tipo"] != "som" { continue }
            s.onda += 1.7; s.fala = true
            if Date().timeIntervalSince(ultima) > 0.3 { ultima = Date(); await viva.update(.init(state: s, staleDate: nil)) }
        }
        await mostra(viva, s.texto.isEmpty ? VozResposta(titulo: "Não ouvi nada", sub: "Toque no botão e fale de novo", nivel: nil) : Compras.responde(s.texto), s.texto)
    }

    static func mostra(_ viva: Activity<VozAtividade>, _ r: VozResposta, _ texto: String = "") async {
        await viva.update(.init(state: .init(texto: texto, r: r), staleDate: nil), alertConfiguration: .init(title: "\(r.titulo)", body: "\(r.sub)", sound: .default))
        try? await Task.sleep(for: .seconds(r.compra == nil ? 7 : 12))
        if viva.content.state.r?.confirmada != true { await viva.end(viva.content, dismissalPolicy: .immediate) }
    }

    static func confirmada(_ id: String) async {
        for viva in Activity<VozAtividade>.activities where viva.content.state.r?.compra == id {
            var s = viva.content.state
            s.r?.confirmada = true
            await viva.update(.init(state: s, staleDate: nil))
            try? await Task.sleep(for: .seconds(2))
            await viva.end(viva.content, dismissalPolicy: .immediate)
        }
    }
}

// a corda de luz dos gráficos do Cifrão, tocada pela voz
private struct Corda: Shape {
    var fase: Double
    var forca: Double
    var animatableData: AnimatablePair<Double, Double> {
        get { .init(fase, forca) }
        set { fase = newValue.first; forca = newValue.second }
    }
    func path(in r: CGRect) -> Path {
        var p = Path()
        for i in 0...60 {
            let k = Double(i) / 60, y = r.midY + r.height * 0.42 * forca * sin(.pi * min(1, k * 1.15)) * (sin(k * 15 - fase * 2) * 0.62 + sin(k * 29 + fase * 3) * 0.38)
            if i == 0 { p.move(to: CGPoint(x: r.minX, y: y)) } else { p.addLine(to: CGPoint(x: r.minX + r.width * k, y: y)) }
        }
        return p
    }
}

// a composição do Início: o azul, a frase à esquerda e o Cifrão grande saindo de baixo. A corda fica abaixo do texto e nunca passa por ele
@available(iOS 18.0, *)
private struct VozVista: View {
    let e: VozAtividade.ContentState
    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            LinearGradient(stops: [.init(color: .black, location: 0), .init(color: Marca.c3, location: 0.62), .init(color: Color(red: 0.16, green: 0.34, blue: 1), location: 1)], startPoint: .top, endPoint: .bottom)
            if e.r == nil {
                ZStack {
                    Corda(fase: e.onda, forca: e.fala ? 1 : 0.12).stroke(Marca.c4, lineWidth: 8).blur(radius: 5)
                    Corda(fase: e.onda, forca: e.fala ? 1 : 0.12).stroke(.white, style: .init(lineWidth: 2.6, lineCap: .round, lineJoin: .round))
                }
                .frame(height: 34).padding(.bottom, 12).accessibilityHidden(true)
            } else if let n = e.r?.nivel { Mar(nivel: n, ceu: false, teto: 0.42) }
            Image(e.r == nil ? "CifIlha" : "CifIlhaFeliz").resizable().scaledToFit().frame(width: 104, height: 104).offset(x: -10, y: 16).accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 3) {
                if let r = e.r {
                    Text(r.titulo).font(.system(size: 20, weight: .bold)).lineLimit(2).minimumScaleFactor(0.8)
                    Text(r.sub).font(.system(size: 15, weight: .medium)).opacity(0.92).lineLimit(2)
                    if let id = r.compra { Confirmar(id: id, pronta: r.confirmada).padding(.top, 4) }
                } else {
                    Text(e.texto.isEmpty ? "Fala que eu escuto" : e.texto).font(.system(size: 20, weight: .bold)).lineLimit(3).truncationMode(.head).minimumScaleFactor(0.85)
                }
                Spacer(minLength: 0)
            }
            .foregroundStyle(.white).shadow(color: .black.opacity(0.35), radius: 4)
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .padding(.leading, 22).padding(.trailing, 118).padding(.top, 8)
        }
        .frame(height: 142).clipped()
        .widgetURL(URL(string: e.r?.abre == true ? "cifrao://abrir/perguntar" : e.r?.compra != nil ? "cifrao://abrir/confirmar" : "cifrao://abrir/inicio"))
    }
}

@available(iOS 18.0, *)
struct VozNaIlhaWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: VozAtividade.self) { c in
            VozVista(e: c.state).activityBackgroundTint(.black).activitySystemActionForegroundColor(.white)
        } dynamicIsland: { c in
            DynamicIsland {
                DynamicIslandExpandedRegion(.bottom) { VozVista(e: c.state) }
            } compactLeading: {
                Rosto(feliz: c.state.r != nil, lado: 25)
            } compactTrailing: {
                if c.state.r == nil { Corda(fase: c.state.onda, forca: c.state.fala ? 1 : 0.15).stroke(.white, style: .init(lineWidth: 2, lineCap: .round)).frame(width: 42, height: 18).accessibilityLabel("Ouvindo") }
                else { Image(systemName: "checkmark").font(.system(size: 14, weight: .black)).foregroundStyle(.white) }
            } minimal: { Rosto(feliz: c.state.r != nil, lado: 24) }
            .contentMargins([.leading, .trailing, .bottom], 0, for: .expanded)
            .keylineTint(Marca.c4)
        }
    }
}

@available(iOS 18.0, *)
struct FalarControle: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "br.com.cifrao.app.falar") {
            ControlWidgetButton(action: OuvirIntent()) { Label("Falar com o Cifrão", systemImage: "waveform") }
        }
        .displayName("Falar com o Cifrão")
        .description("Pergunte se pode gastar ou conte um gasto, sem abrir o app.")
    }
}
