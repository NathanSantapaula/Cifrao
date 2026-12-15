import SwiftUI

@main
struct CifraoApp: App {
    @State private var estado = Estado()
    var body: some Scene {
        WindowGroup {
            // Barra de abas e navegação do próprio iOS: gesto de voltar, títulos grandes e o visual do sistema vêm de graça
            TabView {
                Tab("Início", systemImage: "house.fill") { NavigationStack { InicioView() } }
                Tab("Gastos", systemImage: "creditcard.fill") { NavigationStack { EmBreve(titulo: "Gastos") } }
                Tab("Investir", systemImage: "chart.line.uptrend.xyaxis") { NavigationStack { EmBreve(titulo: "Investir") } }
                Tab("Perfil", systemImage: "person.crop.circle.fill") { NavigationStack { EmBreve(titulo: "Perfil") } }
            }
            .environment(estado)
        }
    }
}

@Observable
final class Estado {
    var dados = Dados.demo()
    var ano: Int
    var mes: Int
    var privado = false // olho oculto: valores escondidos, percentuais seguem visíveis
    init() {
        let hoje = Calendar.current.dateComponents([.year, .month], from: .now)
        ano = hoje.year ?? 2026; mes = (hoje.month ?? 1) - 1
        if !dados.anos.contains(ano), let ultimo = dados.anos.last { ano = ultimo; mes = 11 }
    }
    var resumo: Resumo? { Motor.shared.resumo(dados: dados, ano: ano, mes: mes) }
}

struct EmBreve: View {
    let titulo: String
    var body: some View {
        ContentUnavailableView(titulo, systemImage: "hammer", description: Text("Esta tela ainda vai ser feita no app nativo."))
            .navigationTitle(titulo)
    }
}
