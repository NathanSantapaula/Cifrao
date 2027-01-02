import WidgetKit
import SwiftUI
import AppIntents

// Widget da tela inicial e da tela bloqueada ("Pode gastar hoje") e o botão Novo gasto da Central de Controle (iOS 18).
// O desenho fica em CifraoWidgetViews.swift.

struct Provedor: TimelineProvider {
    func placeholder(in context: Context) -> Entrada { Entrada(date: Date(), dados: Dados()) }

    func getSnapshot(in context: Context, completion: @escaping (Entrada) -> Void) {
        completion(Entrada(date: Date(), dados: montar(lerWidget(), oculto: ocultoAgora())))
    }

    // uma entrada agora; a próxima chega à meia-noite, quando o "por dia" muda
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entrada>) -> Void) {
        let agora = Date()
        let amanha = Calendar.current.startOfDay(for: agora).addingTimeInterval(86400 + 60)
        completion(Timeline(entries: [Entrada(date: agora, dados: montar(lerWidget(), oculto: ocultoAgora(), agora: agora))], policy: .after(amanha)))
    }
}

struct VistaFamilia: View {
    @Environment(\.widgetFamily) var familia
    let e: Entrada

    var body: some View {
        VistaWidget(e: e, tamanho: tamanho, respiro: respiro).widgetURL(URL(string: "cifrao://abrir/inicio"))
    }

    // iOS 17 já põe margens no widget; antes dele, o respiro é nosso
    private var respiro: CGFloat { if #available(iOS 17.0, *) { return 0 } else { return 16 } }

    private var tamanho: Tamanho {
        switch familia {
        case .systemSmall: return .pequeno
        case .systemMedium: return .medio
        default:
            if #available(iOS 16.0, *) {
                if familia == .accessoryCircular { return .circular }
                if familia == .accessoryInline { return .linha }
            }
            return .retangular
        }
    }
}

struct CifraoPainel: Widget {
    let kind = "CifraoWidget"

    var familias: [WidgetFamily] {
        var f: [WidgetFamily] = [.systemSmall, .systemMedium]
        if #available(iOS 16.0, *) { f += [.accessoryRectangular, .accessoryCircular, .accessoryInline] }
        return f
    }

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provedor()) { entrada in
            VistaFamilia(e: entrada)
        }
        .configurationDisplayName("Por dia até o fim do mês")
        .description("Quanto cabe por dia no seu mês, com atalho para anotar um gasto.")
        .supportedFamilies(familias)
    }
}

// Central de Controle e botão de Ação (iOS 18): um toque abre o Novo gasto
@available(iOS 18.0, *)
struct NovoGastoControle: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "br.com.cifrao.app.novo-gasto") {
            ControlWidgetButton(action: OpenURLIntent(URL(string: "cifrao://abrir/gasto")!)) {
                Label("Novo gasto", systemImage: "plus.circle.fill")
            }
        }
        .displayName("Novo gasto")
        .description("Anota um gasto no Cifrão.")
    }
}

@main
struct CifraoWidgetBundle: WidgetBundle {
    var body: some Widget {
        CifraoPainel()
        CifraoHoje()
        if #available(iOSApplicationExtension 17.0, *) {
            CompraNaIlhaWidget()
        }
        if #available(iOSApplicationExtension 18.0, *) {
            NovoGastoControle()
            FalarControle()
            VozNaIlhaWidget()
        }
    }
}

