import SwiftUI

/// Início: o mês em números, com componentes do sistema (List, Section, toolbar, Menu).
struct InicioView: View {
    @Environment(Estado.self) private var estado

    var body: some View {
        @Bindable var estado = estado
        let r = estado.resumo
        List {
            if let r, r.ok {
                Section {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("Patrimônio").font(.subheadline).foregroundStyle(.secondary)
                        Valor(r.patrimonio).font(.largeTitle.bold())
                    }
                    .padding(.vertical, 6)
                }
                Section("Em \(r.mesNome ?? "")") {
                    Linha("Entrou", r.entrou, icone: "arrow.down.circle.fill", cor: .green)
                    Linha("Saiu", r.saiu, icone: "arrow.up.circle.fill", cor: .red)
                    Linha("Sobrou", r.sobrou, icone: "equal.circle.fill", cor: .blue)
                }
                Section("Investimentos") {
                    Linha("Aportado", r.aportado, icone: "chart.line.uptrend.xyaxis.circle.fill", cor: .indigo)
                    Linha("Dá para investir", r.disponivel, icone: "sparkles", cor: .teal)
                }
                if let contas = r.contas, !contas.isEmpty {
                    Section("Contas do mês") {
                        ForEach(contas) { c in
                            HStack {
                                Image(systemName: c.pago ? "checkmark.circle.fill" : "circle").foregroundStyle(c.pago ? .green : .secondary)
                                VStack(alignment: .leading) { Text(c.nome); Text(c.area).font(.caption).foregroundStyle(.secondary) }
                                Spacer()
                                Valor(c.valor)
                            }
                        }
                    }
                }
                if let areas = r.areas, !areas.isEmpty {
                    Section("Para onde foi") {
                        ForEach(areas) { a in HStack { Text(a.nome); Spacer(); Valor(a.valor).foregroundStyle(.secondary) } }
                    }
                }
            } else {
                ContentUnavailableView("Sem dados", systemImage: "tray", description: Text(r?.erro ?? "Não foi possível calcular este mês."))
            }
        }
        .navigationTitle(estado.dados.nome.isEmpty ? "Início" : "Olá, \(estado.dados.nome)")
        .toolbar {
            ToolbarItem(placement: .topBarLeading) {
                Menu {
                    Picker("Ano", selection: $estado.ano) { ForEach(estado.dados.anos, id: \.self) { Text(String($0)).tag($0) } }
                    Picker("Mês", selection: $estado.mes) {
                        ForEach(0..<12, id: \.self) { Text(Calendar(identifier: .gregorian).standaloneMonthSymbols[$0].capitalized).tag($0) }
                    }
                } label: { Label("Período", systemImage: "calendar") }
            }
            ToolbarItem(placement: .topBarTrailing) {
                Button { estado.privado.toggle() } label: {
                    Label(estado.privado ? "Mostrar valores" : "Esconder valores", systemImage: estado.privado ? "eye.slash" : "eye")
                }
            }
        }
        .sensoryFeedback(.selection, trigger: estado.mes)
    }
}

/// Valor em reais que respeita o olho oculto (regra do projeto: todo valor exibido passa por aqui).
struct Valor: View {
    @Environment(Estado.self) private var estado
    let v: Double?
    init(_ v: Double?) { self.v = v }
    var body: some View {
        Text(estado.privado ? "R$ •••" : (v ?? 0).formatted(.currency(code: "BRL").locale(Locale(identifier: "pt_BR"))))
            .monospacedDigit()
            .contentTransition(.numericText())
            .animation(.snappy, value: v)
    }
}

struct Linha: View {
    let titulo: String; let v: Double?; let icone: String; let cor: Color
    init(_ titulo: String, _ v: Double?, icone: String, cor: Color) { self.titulo = titulo; self.v = v; self.icone = icone; self.cor = cor }
    var body: some View {
        HStack { Label(titulo, systemImage: icone).foregroundStyle(.primary, cor); Spacer(); Valor(v) }
    }
}
