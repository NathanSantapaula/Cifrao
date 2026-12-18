package br.com.cifrao.app;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.SweepGradient;
import android.graphics.Typeface;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.InputStream;

/* Widgets a mais da tela inicial, com os mesmos dados que o app manda para o widget principal (CifraoWidget.salvar):
   Meu sonho (foto do objetivo, anel de progresso e quanto falta), Contas do mês (as que faltam pagar)
   e Sequência (os últimos 12 meses como estrelas; cada mês com aporte acende uma). Respeitam o olho do widget. */
final class WidgetsExtras {
    private WidgetsExtras() { }

    static void atualizarTodos(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        for (int id : m.getAppWidgetIds(new ComponentName(c, Sonho.class))) m.updateAppWidget(id, sonho(c));
        for (int id : m.getAppWidgetIds(new ComponentName(c, Contas.class))) m.updateAppWidget(id, contas(c));
        for (int id : m.getAppWidgetIds(new ComponentName(c, Sequencia.class))) m.updateAppWidget(id, seq(c));
    }

    private static JSONObject dados(Context c) {
        try { JSONObject d = new JSONObject(c.getSharedPreferences(CifraoWidget.PREFS, Context.MODE_PRIVATE).getString("dados", "{}")); return d.optBoolean("ok") ? d : null; } catch (Exception e) { return null; }
    }
    private static boolean oculto(Context c) { return c.getSharedPreferences(CifraoWidget.PREFS, Context.MODE_PRIVATE).getBoolean("oculto", false); }

    // ---------- Meu sonho
    static RemoteViews sonho(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_sonho);
        v.setOnClickPendingIntent(R.id.w_raiz, CifraoWidget.abrir(c, "sonho", 31));
        JSONObject d = dados(c); JSONObject s = d == null ? null : d.optJSONObject("sonho");
        Bitmap foto = foto(c, s == null ? "viagem" : s.optString("tipo", "outro"));
        if (foto != null) v.setImageViewBitmap(R.id.w_foto, foto);
        if (s == null) { v.setImageViewBitmap(R.id.w_anel, anel(0, "")); return v; }
        double pct = Math.max(0, Math.min(1, s.optDouble("pct", 0)));
        v.setTextViewText(R.id.w_nome, s.optString("nome", "Seu sonho"));
        String det;
        if (pct >= 1) det = "Você chegou lá!";
        else {
            String falta = oculto(c) ? "R$ ••••" : CifraoWidget.reais(s.optDouble("falta", 0));
            det = "Faltam " + falta + (s.has("prevAno") ? " · previsto " + CifraoWidget.MESES[s.optInt("prevMes", 0)].substring(0, 3) + "/" + s.optInt("prevAno") : "");
        }
        v.setTextViewText(R.id.w_det, det);
        v.setImageViewBitmap(R.id.w_anel, anel(pct, Math.round(pct * 100) + "%"));
        return v;
    }

    private static Bitmap foto(Context c, String tipo) {
        for (String t : new String[] { tipo, "outro" }) {
            try (InputStream in = c.getAssets().open("public/assets/img/objetivos/" + t + ".jpg")) {
                BitmapFactory.Options o = new BitmapFactory.Options(); o.inSampleSize = 2; return BitmapFactory.decodeStream(in, null, o);
            } catch (Exception ignorada) { }
        }
        return null;
    }

    // anel de progresso: trilho de vidro, arco em degradê branco → azul claro com ponta redonda e o percentual no centro
    private static Bitmap anel(double pct, String txt) {
        int n = 240; Bitmap b = Bitmap.createBitmap(n, n, Bitmap.Config.ARGB_8888); Canvas cv = new Canvas(b);
        float w = 22, r = n / 2f - w; RectF o = new RectF(n / 2f - r, n / 2f - r, n / 2f + r, n / 2f + r);
        Paint fundo = new Paint(Paint.ANTI_ALIAS_FLAG); fundo.setColor(0x59000000); cv.drawCircle(n / 2f, n / 2f, r + w / 2f, fundo);
        Paint t = new Paint(Paint.ANTI_ALIAS_FLAG); t.setStyle(Paint.Style.STROKE); t.setStrokeWidth(w); t.setColor(0x40FFFFFF); cv.drawArc(o, 0, 360, false, t);
        if (pct > 0) {
            Paint a = new Paint(Paint.ANTI_ALIAS_FLAG); a.setStyle(Paint.Style.STROKE); a.setStrokeWidth(w); a.setStrokeCap(Paint.Cap.ROUND);
            SweepGradient g = new SweepGradient(n / 2f, n / 2f, new int[] { 0xFF8FB4FF, 0xFFFFFFFF, 0xFF8FB4FF }, null);
            android.graphics.Matrix mx = new android.graphics.Matrix(); mx.setRotate(-90, n / 2f, n / 2f); g.setLocalMatrix(mx); a.setShader(g);
            a.setShadowLayer(10, 0, 0, 0xAA8FB4FF);
            cv.drawArc(o, -90, (float) (Math.max(0.02, pct) * 360), false, a);
        }
        Paint tx = new Paint(Paint.ANTI_ALIAS_FLAG); tx.setColor(Color.WHITE); tx.setTextAlign(Paint.Align.CENTER); tx.setTextSize(58); tx.setTypeface(Typeface.create("sans-serif", Typeface.BOLD));
        cv.drawText(txt, n / 2f, n / 2f + 20, tx);
        return b;
    }

    // ---------- Contas do mês
    static RemoteViews contas(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_contas);
        v.setOnClickPendingIntent(R.id.w_raiz, CifraoWidget.abrir(c, "contas", 32));
        JSONObject d = dados(c); JSONObject k = d == null ? null : d.optJSONObject("contas");
        int[] linhas = { R.id.w_l1, R.id.w_l2, R.id.w_l3, R.id.w_l4 }, nomes = { R.id.w_n1, R.id.w_n2, R.id.w_n3, R.id.w_n4 }, vals = { R.id.w_v1, R.id.w_v2, R.id.w_v3, R.id.w_v4 };
        if (k == null) return v;
        v.setTextViewText(R.id.w_tit, "Contas de " + CifraoWidget.MESES[d.optInt("mes", 0)].substring(0, 3));
        JSONArray it = k.optJSONArray("itens"); int abertas = k.optInt("abertas", 0), pagas = k.optInt("pagas", 0);
        v.setTextViewText(R.id.w_qtd, abertas == 0 ? "em dia" : abertas + (abertas == 1 ? " a pagar" : " a pagar"));
        boolean oc = oculto(c);
        if (abertas == 0) { v.setTextViewText(R.id.w_vazio, pagas > 0 ? "Tudo pago este mês. Boa!" : "Nenhuma conta fixa neste mês"); return v; }
        v.setViewVisibility(R.id.w_vazio, View.GONE);
        for (int i = 0; i < 4; i++) {
            JSONObject x = it == null ? null : it.optJSONObject(i);
            v.setViewVisibility(linhas[i], x == null ? View.GONE : View.VISIBLE);
            if (x == null) continue;
            v.setTextViewText(nomes[i], x.optString("nome")); v.setTextViewText(vals[i], oc ? "R$ ••••" : CifraoWidget.reais(x.optDouble("valor", 0)));
        }
        v.setTextViewText(R.id.w_rod, (abertas > 4 ? "+" + (abertas - 4) + " · " : "") + (oc ? "Total a pagar oculto" : "Falta pagar " + CifraoWidget.reais(k.optDouble("falta", 0))));
        return v;
    }

    // ---------- Sequência
    static RemoteViews seq(Context c) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_seq);
        v.setOnClickPendingIntent(R.id.w_raiz, CifraoWidget.abrir(c, "sequencia", 33));
        JSONObject d = dados(c); JSONObject s = d == null ? null : d.optJSONObject("seq");
        boolean[] acesos = new boolean[12]; int atual = 0, maior = 0;
        if (s != null) {
            atual = s.optInt("atual", 0); maior = s.optInt("maior", 0); JSONArray m = s.optJSONArray("meses");
            for (int i = 0; m != null && i < 12 && i < m.length(); i++) acesos[i] = m.optBoolean(i);
            v.setTextViewText(R.id.w_num, String.valueOf(atual)); v.setTextViewText(R.id.w_un, atual == 1 ? "mês seguido" : "meses seguidos");
            v.setTextViewText(R.id.w_det, atual == 0 ? "Invista este mês para acender a primeira estrela" : s.optBoolean("contaHoje") ? "Recorde: " + maior + (maior == 1 ? " mês" : " meses") : "Invista este mês para manter a sequência");
        }
        v.setImageViewBitmap(R.id.w_ceu, ceu(acesos, cor(atual)));
        return v;
    }

    private static int cor(int n) { return n >= 12 ? 0xFFFFD36B : n >= 6 ? 0xFFE3ECFA : n >= 3 ? 0xFFF0A86E : 0xFF8FB4FF; } // ouro, prata, bronze, azul da marca

    // céu: 12 estrelas num caminho que sobe (mês mais antigo à esquerda); acesas brilham e se ligam, apagadas ficam como poeira
    private static Bitmap ceu(boolean[] acesos, int cor) {
        int W = 720, H = 300; Bitmap b = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888); Canvas cv = new Canvas(b);
        float[][] p = new float[12][2];
        for (int i = 0; i < 12; i++) { float t = i / 11f; p[i][0] = 330 + t * 370; p[i][1] = 250 - (float) (Math.sin(t * Math.PI * 0.9) * 120 + t * 90) + (i % 2 == 0 ? 10 : -10); }
        Paint poeira = new Paint(Paint.ANTI_ALIAS_FLAG); poeira.setColor(0x33FFFFFF);
        java.util.Random rnd = new java.util.Random(7); for (int i = 0; i < 40; i++) cv.drawCircle(rnd.nextInt(W), rnd.nextInt(H), 1 + rnd.nextFloat() * 1.5f, poeira);
        Paint linha = new Paint(Paint.ANTI_ALIAS_FLAG); linha.setStrokeWidth(2.5f); linha.setColor((cor & 0x00FFFFFF) | 0x88000000);
        for (int i = 1; i < 12; i++) if (acesos[i] && acesos[i - 1]) cv.drawLine(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], linha);
        Paint apagada = new Paint(Paint.ANTI_ALIAS_FLAG); apagada.setColor(0x40FFFFFF);
        for (int i = 0; i < 12; i++) {
            float x = p[i][0], y = p[i][1];
            if (!acesos[i]) { cv.drawCircle(x, y, 4, apagada); continue; }
            Paint halo = new Paint(Paint.ANTI_ALIAS_FLAG); halo.setShader(new RadialGradient(x, y, 30, (cor & 0x00FFFFFF) | 0x99000000, cor & 0x00FFFFFF, Shader.TileMode.CLAMP)); cv.drawCircle(x, y, 30, halo);
            Paint raio = new Paint(Paint.ANTI_ALIAS_FLAG); raio.setStrokeWidth(2); raio.setColor(0xCCFFFFFF); cv.drawLine(x - 14, y, x + 14, y, raio); cv.drawLine(x, y - 14, x, y + 14, raio);
            Paint nucleo = new Paint(Paint.ANTI_ALIAS_FLAG); nucleo.setColor(Color.WHITE); cv.drawCircle(x, y, i == 11 ? 7 : 5, nucleo);
        }
        return b;
    }

    public static class Sonho extends AppWidgetProvider {
        @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) m.updateAppWidget(id, sonho(c)); }
    }
    public static class Contas extends AppWidgetProvider {
        @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) m.updateAppWidget(id, contas(c)); }
    }
    public static class Sequencia extends AppWidgetProvider {
        @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) m.updateAppWidget(id, seq(c)); }
    }
}
