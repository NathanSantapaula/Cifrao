package br.com.cifrao.app;

import android.app.Notification;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.regex.Pattern;

/**
 * Captura de gastos: lê só as notificações dos apps de banco e de carteira digital que parecem compra
 * (valor em reais) e guarda numa fila local. O app lê a fila ao abrir (CapturaPlugin.pendentes) e o
 * cliente confirma cada gasto na caixa "A confirmar". Nada sai do aparelho por aqui.
 * A permissão é do próprio Android (Acesso a notificações); o cliente liga e desliga quando quiser.
 */
public class CapturaService extends NotificationListenerService {
    static final String PREFS = "cifrao_captura";
    static final String FILA = "fila";
    private static final int MAX_FILA = 100;
    // shortcut: lista fixa de pacotes de bancos e carteiras do Brasil; incluir novos quando clientes pedirem
    static final String[] APPS = {
        "com.nu.production", "com.itau", "com.itau.iti", "br.com.itau.personnalite", "br.com.bradesco", "com.bradesco",
        "com.santander.app", "br.com.santander.way", "br.com.bb.android", "br.com.gabba.Caixa", "br.gov.caixa.tem",
        "br.com.xp.carteira", "br.com.btgpactual.banking", "br.com.intermedium", "com.c6bank.app", "com.picpay",
        "com.mercadopago.wallet", "br.com.sicoob.sisbr.app", "br.com.ifood.benefits", "br.com.original.bank",
        "com.neon", "br.com.neon", "br.com.will.bank", "br.com.uol.ps.myaccount", "br.com.bancopan.cartoes", "br.com.sicredi",
        "br.com.banrisul", "br.com.caixa", "com.btg.pactual", "br.com.xp.cartao", "com.agibank", "br.com.bv", "br.com.safra",
        "com.google.android.apps.walletnfcrel", "com.samsung.android.spay"
    };
    private static final Pattern OCULTO = Pattern.compile("sensitive|sens[ií]ve|oculto|hidden", Pattern.CASE_INSENSITIVE);
    private static final Pattern DINHEIRO = Pattern.compile("R\\$\\s*\\d");

    static boolean monitorado(String pkg) {
        if (pkg == null) return false;
        for (String a : APPS) if (pkg.equals(a) || pkg.startsWith(a + ".")) return true;
        return false;
    }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        try {
            // build de teste também aceita o shell, para o teste no emulador (adb shell cmd notification post)
            boolean teste = (getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0 && "com.android.shell".equals(sbn.getPackageName());
            if (!teste && !monitorado(sbn.getPackageName())) return;
            Bundle ex = sbn.getNotification().extras;
            String titulo = String.valueOf(ex.getCharSequence(Notification.EXTRA_TITLE, ""));
            CharSequence big = ex.getCharSequence(Notification.EXTRA_BIG_TEXT);
            String texto = String.valueOf(big != null ? big : ex.getCharSequence(Notification.EXTRA_TEXT, ""));
            String tudo = (titulo + " " + texto).trim();
            // Android 15+: aviso com número parecido com código (ex.: "final 1234") chega escondido para apps de terceiros.
            // Sem valor para ler: o Cifrão avisa a compra e abre o gasto novo já no banco certo
            if (!DINHEIRO.matcher(tudo).find()) { if (OCULTO.matcher(texto).find() && !MainActivity.naTela) GastoAviso.oculto(this, sbn.getPackageName()); return; } // só o que tem valor em reais; a leitura fina é no app (lerAvisoGasto)
            JSONObject o = new JSONObject();
            o.put("app", sbn.getPackageName());
            o.put("texto", tudo.length() > 400 ? tudo.substring(0, 400) : tudo);
            o.put("em", sbn.getPostTime());
            o.put("cid", sbn.getPackageName().hashCode() + "-" + sbn.getPostTime());
            guardar(this, o);
            CapturaPlugin.avisar(o);
            if (!MainActivity.naTela) GastoAviso.mostrar(this, o); // com o app aberto, o próprio app já mostra
        } catch (Exception e) { android.util.Log.w("CifraoCaptura", "aviso fora do padrão", e); /* segue sem capturar */ }
    }

    static synchronized void guardar(Context ctx, JSONObject o) throws Exception {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        JSONArray fila = new JSONArray(p.getString(FILA, "[]"));
        fila.put(o);
        while (fila.length() > MAX_FILA) fila.remove(0);
        p.edit().putString(FILA, fila.toString()).apply();
    }

    static synchronized JSONArray tirarTudo(Context ctx) throws Exception {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        JSONArray fila = new JSONArray(p.getString(FILA, "[]"));
        p.edit().putString(FILA, "[]").apply();
        return fila;
    }
}
