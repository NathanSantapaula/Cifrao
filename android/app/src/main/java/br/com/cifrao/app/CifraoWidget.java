package br.com.cifrao.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONObject;
import java.text.NumberFormat;
import java.util.Calendar;
import java.util.Locale;

/* Widget da tela inicial: "Pode gastar hoje" (o que cabe no mês dividido pelos dias que faltam, refeito a cada dia aqui mesmo),
   a barra do mês, contas a pagar e os atalhos de gasto e do assistente. Os dados chegam do app (NativoPlugin.widget);
   o olho do widget é só dele, para o cliente esconder os valores na tela inicial. Sair da conta apaga os dados. */
public class CifraoWidget extends AppWidgetProvider {
    static final String PREFS = "cifrao_widget";
    static final String OLHO = "br.com.cifrao.app.WIDGET_OLHO";
    static final String[] MESES = { "janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro" };

    static void salvar(Context c, String json) {
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("dados", json).apply();
        atualizarTodos(c);
    }

    static void atualizarTodos(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, CifraoWidget.class));
        for (int id : ids) desenhar(c, m, id);
        WidgetsExtras.atualizarTodos(c); // sonho, contas e sequência usam os mesmos dados e o mesmo olho
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) desenhar(c, m, id); }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { desenhar(c, m, id); }

    @Override
    public void onReceive(Context c, Intent i) {
        if (OLHO.equals(i.getAction())) {
            SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            p.edit().putBoolean("oculto", !p.getBoolean("oculto", false)).apply();
            atualizarTodos(c);
            return;
        }
        super.onReceive(c, i);
    }

    static PendingIntent abrir(Context c, String acao, int req) {
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("cifrao://abrir/" + acao), c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static String reais(double v) {
        NumberFormat f = NumberFormat.getCurrencyInstance(new Locale("pt", "BR"));
        f.setMaximumFractionDigits(0); f.setMinimumFractionDigits(0);
        return f.format(Math.round(v)).replace(' ', ' ');
    }

    static void desenhar(Context c, AppWidgetManager m, int id) {
        Bundle o = m.getAppWidgetOptions(id);
        boolean pequeno = o != null && o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 300) < 200;
        RemoteViews v = new RemoteViews(c.getPackageName(), pequeno ? R.layout.widget_pequeno : R.layout.widget_grande);
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        boolean oculto = p.getBoolean("oculto", false);
        v.setImageViewResource(R.id.w_olho, oculto ? R.drawable.ic_olho_fechado : R.drawable.ic_olho);

        v.setOnClickPendingIntent(R.id.w_raiz, abrir(c, "inicio", 1));
        v.setOnClickPendingIntent(R.id.w_gasto, abrir(c, "gasto", 2));
        if (!pequeno) v.setOnClickPendingIntent(R.id.w_ia, abrir(c, "assistente", 3));
        Intent olho = new Intent(c, CifraoWidget.class).setAction(OLHO);
        v.setOnClickPendingIntent(R.id.w_olho, PendingIntent.getBroadcast(c, 4, olho, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));

        String rotulo = pequeno ? "Hoje" : "Pode gastar hoje", valor = "R$ —", sub = "", detalhe = "Abra o Cifrão para começar";
        double pct = 0; boolean alerta = false;
        try {
            JSONObject d = new JSONObject(p.getString("dados", "{}"));
            if (d.optBoolean("ok")) {
                Calendar h = Calendar.getInstance();
                int ano = d.getInt("ano"), mes = d.getInt("mes");
                double restante = d.optDouble("restante", 0), limite = d.optDouble("limite", 0), gasto = d.optDouble("gasto", 0);
                int contas = d.optInt("contasN", d.optInt("contas", 0));
                String mn = MESES[mes];
                if (h.get(Calendar.YEAR) == ano && h.get(Calendar.MONTH) == mes) {
                    int dias = h.getActualMaximum(Calendar.DAY_OF_MONTH) - h.get(Calendar.DAY_OF_MONTH) + 1;
                    double porDia = restante > 0 ? Math.floor(restante / dias) : 0;
                    pct = limite > 0 ? Math.min(1, gasto / limite) : 0;
                    alerta = restante <= 0;
                    valor = oculto ? "R$ ••••" : reais(porDia);
                    sub = dias == 1 ? "último dia de " + mn : "por dia · faltam " + dias + " dias";
                    if (alerta) detalhe = oculto ? "O limite de " + mn + " já foi" : "Passou " + reais(-restante) + " do limite de " + mn;
                    else detalhe = (oculto ? "Ainda cabe no mês" : reais(restante) + " livres em " + mn) + (contas > 0 ? " · " + contas + (contas == 1 ? " conta a pagar" : " contas a pagar") : "");
                } else {
                    valor = oculto ? "R$ ••••" : "R$ —";
                    detalhe = "Abra o Cifrão para virar o mês";
                }
            }
        } catch (Exception e) { /* dados antigos ou vazios: fica o convite para abrir o app */ }

        v.setTextViewText(R.id.w_rotulo, rotulo);
        v.setTextViewText(R.id.w_valor, valor);
        if (!pequeno) { v.setTextViewText(R.id.w_sub, sub); v.setTextViewText(R.id.w_detalhe, detalhe); }
        v.setViewVisibility(R.id.w_barra, alerta ? View.GONE : View.VISIBLE);
        v.setViewVisibility(R.id.w_barra_alerta, alerta ? View.VISIBLE : View.GONE);
        v.setProgressBar(R.id.w_barra, 1000, (int) Math.round(pct * 1000), false);
        m.updateAppWidget(id, v);
    }
}
