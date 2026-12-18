package br.com.cifrao.app;

import android.app.AlarmManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONArray;
import org.json.JSONObject;

/* O Android apaga os alarmes ao reiniciar: reagenda os lembretes de contas guardados (sem precisar abrir o app). */
public class LembreteBoot extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        if (!Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()) && !"android.intent.action.MY_PACKAGE_REPLACED".equals(i.getAction())) return;
        try {
            JSONArray itens = new JSONArray(c.getSharedPreferences("cifrao_lembretes", Context.MODE_PRIVATE).getString("itens", "[]"));
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            for (int k = 0; k < itens.length(); k++) {
                JSONObject it = itens.getJSONObject(k); long q = it.getLong("quando");
                if (q > System.currentTimeMillis()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, q, NativoPlugin.pi(c, it.getString("id"), it.optString("titulo"), it.optString("corpo")));
            }
        } catch (Exception ignorada) { }
    }
}
