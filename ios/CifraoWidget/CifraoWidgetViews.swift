import WidgetKit
import SwiftUI
import AppIntents

// Desenho do widget, usado pela extensão (CifraoWidget.swift) e pelo app (vitrine de prints em DEBUG, SceneDelegate.swift).
// Os dados vêm do app pelo App Group (Nativo.gravarWidget). Sair da conta manda {ok: false} e volta o convite para abrir o app.

let cifraoGrupo = "group.br.com.cifrao.app"
private let nomesMes = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]

struct Dados {
    var ok = false
    var valor = "R$ —"
    var sub = ""
    var detalhe = "Abra o Cifrão para começar"
    var curto = "Abra o Cifrão" // tela bloqueada, numa linha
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

func ocultoAgora() -> Bool { UserDefaults(suiteName: cifraoGrupo)?.bool(forKey: "oculto") ?? false }

func lerWidget() -> [String: Any]? {
    guard let bytes = UserDefaults(suiteName: cifraoGrupo)?.data(forKey: "widget") else { return nil }
    return (try? JSONSerialization.jsonObject(with: bytes)) as? [String: Any]
}

// mesmo cálculo do widget do Android: o restante do mês dividido pelos dias que faltam, refeito a cada dia
func montar(_ d: [String: Any]?, oculto: Bool, agora: Date = Date()) -> Dados {
    var r = Dados()
    r.oculto = oculto
    guard let d = d, (d["ok"] as? Bool) == true else { return r }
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
    r.pct = limite > 0 ? min(1, max(0, gasto / limite)) : 0
    r.valor = oculto ? "R$ ••••" : reais(restante > 0 ? (restante / Double(dias)).rounded(.down) : 0)
    r.sub = dias == 1 ? "último dia de \(nome)" : "por dia · faltam \(dias) dias"
    r.curto = r.alerta ? "Limite de \(nome) passou" : "\(oculto ? "R$ ••••" : reais(max(0, (Compras.hoje(agora)?.cabe ?? restante / Double(dias)).rounded(.down)))) para hoje"
    if r.alerta {
        r.detalhe = oculto ? "O limite de \(nome) já foi" : "Passou \(reais(-restante)) do limite"
    } else {
        let base = oculto ? "Ainda cabe no mês" : "\(reais(restante)) livres em \(nome)"
        r.detalhe = contas > 0 ? base + " · \(contas) \(contas == 1 ? "conta" : "contas") a pagar" : base
    }
    return r
}

// o olho do widget: esconde e mostra os valores só nele (iOS 17 ou depois)
@available(iOS 17.0, *)
struct AlternarOlhoIntent: AppIntent {
    static var title: LocalizedStringResource = "Mostrar ou esconder valores"
    static var isDiscoverable: Bool = false

    func perform() async throws -> some IntentResult {
        let g = UserDefaults(suiteName: cifraoGrupo)
        g?.set(!(g?.bool(forKey: "oculto") ?? false), forKey: "oculto")
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

// cores da marca: degradê azul escuro da abertura do app (#02040f → #050a36 → #0b1a8f → #1c3cf0)
enum Marca {
    static let c1 = Color(red: 0.008, green: 0.016, blue: 0.059)
    static let c2 = Color(red: 0.020, green: 0.039, blue: 0.212)
    static let c3 = Color(red: 0.043, green: 0.102, blue: 0.561)
    static let c4 = Color(red: 0.110, green: 0.235, blue: 0.941)
    static var fundo: some View {
        ZStack {
            LinearGradient(colors: [c1, c2, c3, c4], startPoint: .topLeading, endPoint: .bottomTrailing)
            RadialGradient(colors: [c4.opacity(0.55), .clear], center: .bottomTrailing, startRadius: 4, endRadius: 170) // luz no canto, como a aurora do Início
            RadialGradient(colors: [Color.white.opacity(0.10), .clear], center: .topLeading, startRadius: 2, endRadius: 120)
        }
    }
    static let suave = Color.white.opacity(0.68)
    static let alerta = Color(red: 1.0, green: 0.42, blue: 0.42)
}

// barra do mês: trilho de vidro e o que já foi em luz (vermelho quando o limite passou)
struct BarraMes: View {
    let pct: Double
    let alerta: Bool
    var body: some View {
        GeometryReader { g in
            ZStack(alignment: .leading) {
                Capsule().fill(Color.white.opacity(0.16))
                Capsule()
                    .fill(LinearGradient(colors: alerta ? [Marca.alerta, Marca.alerta.opacity(0.8)] : [Color.white.opacity(0.75), .white], startPoint: .leading, endPoint: .trailing))
                    .frame(width: max(6, g.size.width * (alerta ? 1 : pct)))
                    .shadow(color: (alerta ? Marca.alerta : .white).opacity(0.55), radius: 4)
            }
        }
        .frame(height: 6)
        .accessibilityLabel(alerta ? "Limite do mês passou" : "Usado do mês: \(Int(pct * 100))%")
    }
}

// a marca escrita fina, como no logo
struct MarcaEscrita: View {
    var body: some View {
        Text("cifrão").font(.system(size: 12, weight: .light, design: .rounded)).foregroundColor(Marca.suave).tracking(0.4)
    }
}

enum Tamanho { case pequeno, medio, retangular, circular, linha }

struct VistaWidget: View {
    let e: Entrada
    let tamanho: Tamanho
    var vitrine = false // no app (prints): desenha o próprio fundo arredondado
    var respiro: CGFloat = 16

    var body: some View {
        switch tamanho {
        case .pequeno: caixa(pequeno, largura: 170)
        case .medio: caixa(medio, largura: 364)
        case .retangular: retangular
        case .circular: circular
        case .linha: Text(e.dados.curto)
        }
    }

    @ViewBuilder private func caixa<V: View>(_ v: V, largura: CGFloat) -> some View {
        if vitrine {
            v.frame(width: largura, height: 170).background(Marca.fundo).clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
        } else if #available(iOS 17.0, *) {
            v.containerBackground(for: .widget) { Marca.fundo }
        } else {
            v.background(Marca.fundo)
        }
    }

    private var valor: some View {
        Text(e.dados.valor)
            .font(.system(size: tamanho == .pequeno ? 30 : 34, weight: .semibold, design: .rounded))
            .foregroundColor(.white)
            .minimumScaleFactor(0.5).lineLimit(1)
            .shadow(color: Marca.c4.opacity(0.9), radius: 10) // a luz atrás do número, como o patrimônio do Início
    }

    private var pequeno: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack { MarcaEscrita(); Spacer(); olho }
            Spacer(minLength: 6)
            Text(e.dados.ok ? "Pode gastar hoje" : "Cifrão").font(.system(size: 12, weight: .medium)).foregroundColor(Marca.suave)
            valor
            Text(e.dados.ok ? e.dados.sub : e.dados.detalhe).font(.system(size: 11)).foregroundColor(Marca.suave).lineLimit(2)
            Spacer(minLength: 8)
            BarraMes(pct: e.dados.pct, alerta: e.dados.alerta)
        }
        .padding(respiro)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private var medio: some View {
        HStack(alignment: .center, spacing: 14) {
            VStack(alignment: .leading, spacing: 0) {
                HStack { MarcaEscrita(); Spacer(); olho }
                Spacer(minLength: 4)
                Text("Pode gastar hoje").font(.system(size: 12, weight: .medium)).foregroundColor(Marca.suave)
                valor
                Text(e.dados.sub).font(.system(size: 11)).foregroundColor(Marca.suave).lineLimit(1)
                Spacer(minLength: 8)
                BarraMes(pct: e.dados.pct, alerta: e.dados.alerta)
                Text(e.dados.detalhe).font(.system(size: 11, weight: .medium)).foregroundColor(e.dados.alerta ? Marca.alerta : .white.opacity(0.88)).lineLimit(1).padding(.top, 6)
            }
            VStack(spacing: 10) {
                botao("plus", "Gasto", "gasto")
                botao("sparkles", "Assistente", "assistente")
            }
        }
        .padding(respiro)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    // botões de vidro, como as ações em círculo do Início
    private func botao(_ ic: String, _ rot: String, _ acao: String) -> some View {
        Link(destination: URL(string: "cifrao://abrir/\(acao)")!) {
            VStack(spacing: 4) {
                Image(systemName: ic).font(.system(size: 17, weight: .semibold)).foregroundColor(.white)
                    .frame(width: 46, height: 46)
                    .background(Circle().fill(Color.white.opacity(0.14)))
                    .overlay(Circle().stroke(Color.white.opacity(0.28), lineWidth: 0.6))
                Text(rot).font(.system(size: 10, weight: .medium)).foregroundColor(Marca.suave)
            }
        }
        .accessibilityLabel(rot)
    }

    // tela bloqueada: sem fundo, o sistema tinge
    private var retangular: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text("Pode gastar hoje").font(.system(size: 12, weight: .medium))
            Text(e.dados.valor).font(.system(size: 20, weight: .semibold, design: .rounded)).lineLimit(1).minimumScaleFactor(0.6)
            ProgressView(value: e.dados.alerta ? 1 : e.dados.pct)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    @ViewBuilder private var circular: some View {
        if #available(iOS 16.0, *) {
            Gauge(value: e.dados.alerta ? 1 : e.dados.pct) { Text("Mês") } currentValueLabel: {
                Text(e.dados.alerta ? "!" : "\(Int((1 - e.dados.pct) * 100))%").font(.system(size: 13, weight: .semibold, design: .rounded))
            }
            .gaugeStyle(.accessoryCircularCapacity)
            .accessibilityLabel(e.dados.alerta ? "Limite do mês passou" : "Sobra \(Int((1 - e.dados.pct) * 100))% do limite do mês")
        }
    }

    @ViewBuilder private var olho: some View {
        if vitrine {
            Image(systemName: e.dados.oculto ? "eye.slash" : "eye").font(.system(size: 12)).foregroundColor(Marca.suave)
        } else if #available(iOS 17.0, *) {
            Button(intent: AlternarOlhoIntent()) {
                Image(systemName: e.dados.oculto ? "eye.slash" : "eye").font(.system(size: 12)).foregroundColor(Marca.suave)
                    .frame(width: 26, height: 22, alignment: .trailing) // área de toque maior
            }
            .buttonStyle(.plain)
            .accessibilityLabel(e.dados.oculto ? "Mostrar valores" : "Esconder valores")
        }
    }
}

// vitrine para os prints do CI: os tamanhos com dados de exemplo (o app abre isso com -vitrineWidget, só em DEBUG)
struct VitrineWidget: View {
    private func exemplo(restante: Double, oculto: Bool = false) -> Entrada {
        let c = Calendar.current.dateComponents([.year, .month], from: Date())
        let d: [String: Any] = ["ok": true, "ano": c.year ?? 2026, "mes": (c.month ?? 1) - 1, "restante": restante, "limite": 4000, "gasto": 4000 - max(restante, 0) - 600, "contas": 2]
        return Entrada(date: Date(), dados: montar(d, oculto: oculto))
    }
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.55, green: 0.62, blue: 0.80), Color(red: 0.20, green: 0.25, blue: 0.45)], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            VStack(spacing: 18) {
                HStack(spacing: 20) {
                    VistaWidget(e: exemplo(restante: 1850), tamanho: .pequeno, vitrine: true)
                    VistaWidget(e: exemplo(restante: 1850, oculto: true), tamanho: .pequeno, vitrine: true)
                }
                VistaWidget(e: exemplo(restante: 1850), tamanho: .medio, vitrine: true)
                VistaWidget(e: exemplo(restante: -230), tamanho: .medio, vitrine: true)
                HStack(spacing: 16) {
                    VistaWidget(e: exemplo(restante: 1850), tamanho: .retangular).frame(width: 170, height: 72)
                    VistaWidget(e: exemplo(restante: 1850), tamanho: .circular).frame(width: 72, height: 72)
                }
                .foregroundColor(.white)
                .padding(12)
                .background(RoundedRectangle(cornerRadius: 18).fill(Color.black.opacity(0.25)))
            }
        }
    }
}
