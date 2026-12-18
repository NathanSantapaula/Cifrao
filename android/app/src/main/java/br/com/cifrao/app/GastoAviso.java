package br.com.cifrao.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/* Gasto visto numa notificação de banco: o Cifrão avisa na hora com "Anotar" e "Ignorar", sem abrir o app.
   Anotar marca o item da fila como confirmado (o app grava ao abrir, já na categoria certa); Ignorar tira da fila.
   Na tela bloqueada aparece só "Novo gasto para anotar" (sem valor nem banco). */
public class GastoAviso extends android.content.BroadcastReceiver {
    static final String CANAL = "gastos";
    static final String OK = "br.com.cifrao.app.GASTO_OK", NAO = "br.com.cifrao.app.GASTO_NAO";
    private static final Pattern VALOR = Pattern.compile("R\\$\\s*([\\d.]+,\\d{2})");

    static void canal(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationChannel ch = new NotificationChannel(CANAL, "Gastos capturados", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Avisa quando um gasto do banco pode ser anotado no Cifrão");
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    private static PendingIntent acao(Context c, String acao, String cid, int nid) {
        Intent i = new Intent(c, GastoAviso.class).setAction(acao).putExtra("cid", cid).putExtra("nid", nid);
        return PendingIntent.getBroadcast(c, (acao + cid).hashCode(), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static String banco(Context c, String pkg) {
        try { PackageManager pm = c.getPackageManager(); return String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0))); } catch (Exception e) { return "o banco"; }
    }

    static void mostrar(Context c, JSONObject o) {
        try {
            Matcher m = VALOR.matcher(o.optString("texto"));
            if (!m.find()) return;
            canal(c);
            String cid = o.getString("cid"); int nid = cid.hashCode();
            String titulo = "R$ " + m.group(1) + " no " + banco(c, o.optString("app"));
            Intent abrir = new Intent(Intent.ACTION_VIEW, Uri.parse("cifrao://abrir/confirmar"), c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            NotificationCompat.Builder pub = new NotificationCompat.Builder(c, CANAL).setSmallIcon(R.drawable.ic_stat_cifrao).setColor(0xFF1C3CF0)
                .setContentTitle("Novo gasto para anotar").setContentText("Abra o Cifrão para ver");
            NotificationCompat.Builder n = new NotificationCompat.Builder(c, CANAL)
                .setSmallIcon(R.drawable.ic_stat_cifrao).setColor(0xFF1C3CF0)
                .setContentTitle(titulo).setContentText("Anotar no Cifrão?")
                .setStyle(new NotificationCompat.BigTextStyle().bigText(o.optString("texto")).setSummaryText("Anotar no Cifrão?"))
                .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub.build())
                .setCategory(NotificationCompat.CATEGORY_RECOMMENDATION).setAutoCancel(true).setOnlyAlertOnce(true)
                .setContentIntent(PendingIntent.getActivity(c, nid, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
                .addAction(0, "Anotar", acao(c, OK, cid, nid))
                .addAction(0, "Ignorar", acao(c, NAO, cid, nid));
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(nid, n.build());
        } catch (SecurityException e) { /* sem permissão de notificação: fica só na caixa A confirmar */ } catch (Exception e) { android.util.Log.w("CifraoCaptura", "aviso do gasto", e); }
    }

    // aviso do banco escondido pelo Android (parece código): avisa a compra e abre o gasto novo; o valor o cliente digita
    static void oculto(Context c, String pkg) {
        try {
            canal(c); int nid = ("oculto" + pkg).hashCode();
            Intent abrir = new Intent(Intent.ACTION_VIEW, Uri.parse("cifrao://abrir/gasto"), c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            NotificationCompat.Builder n = new NotificationCompat.Builder(c, CANAL).setSmallIcon(R.drawable.ic_stat_cifrao).setColor(0xFF1C3CF0)
                .setContentTitle("Compra no " + banco(c, pkg)).setContentText("Toque para anotar o valor no Cifrão")
                .setCategory(NotificationCompat.CATEGORY_RECOMMENDATION).setAutoCancel(true).setOnlyAlertOnce(true)
                .setContentIntent(PendingIntent.getActivity(c, nid, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(nid, n.build());
        } catch (Exception ignorada) { }
    }

    @Override
    public void onReceive(Context c, Intent i) {
        String cid = i.getStringExtra("cid"); int nid = i.getIntExtra("nid", 0);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        try {
            synchronized (CapturaService.class) {
                android.content.SharedPreferences p = c.getSharedPreferences(CapturaService.PREFS, Context.MODE_PRIVATE);
                JSONArray fila = new JSONArray(p.getString(CapturaService.FILA, "[]")), nova = new JSONArray();
                for (int k = 0; k < fila.length(); k++) {
                    JSONObject o = fila.getJSONObject(k);
                    if (cid != null && cid.equals(o.optString("cid"))) { if (NAO.equals(i.getAction())) continue; o.put("confirmar", true); }
                    nova.put(o);
                }
                p.edit().putString(CapturaService.FILA, nova.toString()).apply();
            }
        } catch (Exception ignorada) { }
        if (NAO.equals(i.getAction())) { nm.cancel(nid); return; }
        canal(c);
        NotificationCompat.Builder n = new NotificationCompat.Builder(c, CANAL).setSmallIcon(R.drawable.ic_stat_cifrao).setColor(0xFF1C3CF0)
            .setContentTitle("Anotado ✓").setContentText("Entra nos seus gastos quando você abrir o Cifrão.").setOnlyAlertOnce(true).setTimeoutAfter(5000).setAutoCancel(true);
        try { nm.notify(nid, n.build()); } catch (SecurityException e) { nm.cancel(nid); }
    }
}
