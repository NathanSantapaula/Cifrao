import WidgetKit
import SwiftUI
import AppIntents

// Widget da tela inicial e da tela bloqueada: "Pode gastar hoje" (o que sobra no mês ÷ dias que faltam),
// a barra do mês, contas a pagar e os atalhos. Os dados vêm do app pelo App Group (Nativo.gravarWidget, em SceneDelegate.swift).
// Sair da conta manda {ok: false} e o widget volta ao convite para abrir o app.

private let grupo = "group.br.com.cifrao.app"
private let nomesMes = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]

struct Dados {
    var ok = false
    var valor = "R$ —"
    var sub = ""
    var detalhe = "Abra o Cifrão para começar"
    var pct = 0.0
    var alerta = false
    var oculto = false
}

struct Entrada: TimelineEntry {
    let date: Date
    let dados: Dados
}

func reais(_ v: Double) -> String {
    let f = NumberFormatter()
    f.numberStyle = .currency
    f.locale = Locale(identifier: "pt_BR")
    f.maximumFractionDigits = 0
    f.minimumFractionDigits = 0
    return f.string(from: NSNumber(value: v.rounded())) ?? "R$ —"
}

func ocultoAgora() -> Bool { UserDefaults(suiteName: grupo)?.bool(forKey: "oculto") ?? false }

// mesmo cálculo do widget do Android: o restante do mês dividido pelos dias que faltam, refeito a cada dia
func montar(oculto: Bool, agora: Date = Date()) -> Dados {
    var r = Dados()
    r.oculto = oculto
    guard let g = UserDefaults(suiteName: grupo), let bytes = g.data(forKey: "widget"),
          let d = (try? JSONSerialization.jsonObject(with: bytes)) as? [String: Any], (d["ok"] as? Bool) == true else { return r }
    func num(_ k: String) -> Double { (d[k] as? NSNumber)?.doubleValue ?? 0 }
    let ano = Int(num("ano")), mes = Int(num("mes"))
    guard (0...11).contains(mes) else { return r }
    let restante = num("restante"), limite = num("limite"), gasto = num("gasto"), contas = Int(num("contas"))
    let cal = Calendar.current
    let hoje = cal.dateComponents([.year, .month, .day], from: agora)
    let nome = nomesMes[mes]
    guard hoje.year == ano, hoje.month == mes + 1 else {
        r.valor = oculto ? "R$ ••••" : "R$ —"
        r.detalhe = "Abra o Cifrão para virar o mês"
        return r
    }
    let total = cal.range(of: .day, in: .month, for: agora)?.count ?? 30
    let dias = total - (hoje.day ?? 1) + 1
    r.ok = true
    r.alerta = restante <= 0
    r.pct = limite > 0 ? min(1, gasto / limite) : 0
    r.valor = oculto ? "R$ ••••" : reais(restante > 0 ? (restante / Double(dias)).rounded(.down) : 0)
    r.sub = dias == 1 ? "último dia de \(nome)" : "por dia · faltam \(dias) dias"
    if r.alerta {
        r.detalhe = oculto ? "O limite de \(nome) já foi" : "Passou \(reais(-restante)) do limite de \(nome)"
    } else {
        let base = oculto ? "Ainda cabe no mês" : "\(reais(restante)) livres em \(nome)"
        r.detalhe = contas > 0 ? base + " · \(contas) \(contas == 1 ? "conta a pagar" : "contas a pagar")" : base
    }
    return r
}

struct Provedor: TimelineProvider {
    func placeholder(in context: Context) -> Entrada { Entrada(date: Date(), dados: montar(oculto: false)) }

    func getSnapshot(in context: Context, completion: @escaping (Entrada) -> Void) {
        completion(Entrada(date: Date(), dados: montar(oculto: ocultoAgora())))
    }

    // uma entrada agora; a próxima chega à meia-noite, quando o "por dia" muda
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entrada>) -> Void) {
        let agora = Date()
        let amanha = Calendar.current.startOfDay(for: agora).addingTimeInterval(86400)
        completion(Timeline(entries: [Entrada(date: agora, dados: montar(oculto: ocultoAgora(), agora: agora))], policy: .after(amanha)))
    }
}

// o olho do widget: esconde e mostra os valores só nele (iOS 17 ou depois)
@available(iOS 17.0, *)
struct AlternarOlhoIntent: AppIntent {
    static var title: LocalizedStringResource = "Mostrar ou esconder valores"

    func perform() async throws -> some IntentResult {
        let g = UserDefaults(suiteName: grupo)
        g?.set(!(g?.bool(forKey: "oculto") ?? false), forKey: "oculto")
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

struct VistaWidget: View {
    @Environment(\.widgetFamily) var familia
    let e: Entrada

    var body: some View {
        switch familia {
        case .systemSmall:
            pequeno.fundo().widgetURL(URL(string: "cifrao://abrir/inicio"))
        case .systemMedium:
            medio.fundo().widgetURL(URL(string: "cifrao://abrir/inicio"))
        default:
            bloqueio.widgetURL(URL(string: "cifrao://abrir/inicio"))
        }
    }

    private var pequeno: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Hoje").font(.caption).foregroundColor(.white.opacity(0.75))
            Text(e.dados.valor).font(.system(size: 22, weight: .bold)).foregroundColor(.white).minimumScaleFactor(0.5).lineLimit(1)
            Spacer(minLength: 0)
            ProgressView(value: e.dados.pct).tint(e.dados.alerta ? .red : .white)
        }
        .padding(14)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private var medio: some View {
        HStack(alignment: .top, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                HStack {
                    Text("Pode gastar hoje").font(.caption).foregroundColor(.white.opacity(0.75))
                    Spacer()
                    olho
                }
                Text(e.dados.valor).font(.system(size: 28, weight: .bold)).foregroundColor(.white).minimumScaleFactor(0.5).lineLimit(1)
                Text(e.dados.sub).font(.caption2).foregroundColor(.white.opacity(0.75)).lineLimit(1)
                Spacer(minLength: 2)
                ProgressView(value: e.dados.pct).tint(e.dados.alerta ? .red : .white)
                Text(e.dados.detalhe).font(.caption2).foregroundColor(e.dados.alerta ? .red : .white.opacity(0.85)).lineLimit(1)
            }
            VStack(spacing: 10) {
                Link(destination: URL(string: "cifrao://abrir/gasto")!) {
                    Image(systemName: "plus.circle.fill").font(.title2).foregroundColor(.white)
                }
                Link(destination: URL(string: "cifrao://abrir/assistente")!) {
                    Image(systemName: "sparkles").font(.title3).foregroundColor(.white)
                }
            }
        }
        .padding(14)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    // tela bloqueada: sem fundo, o sistema tinge
    private var bloqueio: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text("Pode gastar hoje").font(.caption2)
            Text(e.dados.valor).font(.headline).lineLimit(1)
            ProgressView(value: e.dados.pct)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    @ViewBuilder private var olho: some View {
        if #available(iOS 17.0, *) {
            Button(intent: AlternarOlhoIntent()) {
                Image(systemName: e.dados.oculto ? "eye.slash" : "eye").font(.caption).foregroundColor(.white.opacity(0.8))
            }
            .buttonStyle(.plain)
        }
    }
}

extension View {
    // fundo da marca (degradê azul escuro): containerBackground no iOS 17, senão o fundo comum
    @ViewBuilder func fundo() -> some View {
        let degrade = LinearGradient(colors: [Color(red: 0.008, green: 0.016, blue: 0.04), Color(red: 0.043, green: 0.165, blue: 0.56), Color(red: 0.110, green: 0.235, blue: 0.94)], startPoint: .topLeading, endPoint: .bottomTrailing)
        if #available(iOS 17.0, *) {
            self.containerBackground(for: .widget) { degrade }
        } else {
            self.background(degrade)
        }
    }
}

struct CifraoPainel: Widget {
    let kind = "CifraoWidget"

    var familias: [WidgetFamily] {
        var f: [WidgetFamily] = [.systemSmall, .systemMedium]
        if #available(iOS 16.0, *) { f.append(.accessoryRectangular) }
        return f
    }

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provedor()) { entrada in
            VistaWidget(e: entrada)
        }
        .configurationDisplayName("Cifrão")
        .description("Quanto dá para gastar hoje neste mês.")
        .supportedFamilies(familias)
    }
}

@main
struct CifraoWidgetBundle: WidgetBundle {
    var body: some Widget {
        CifraoPainel()
    }
}
