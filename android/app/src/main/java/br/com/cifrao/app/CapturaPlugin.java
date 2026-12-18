package br.com.cifrao.app;

import android.content.ComponentName;
import android.content.Intent;
import android.provider.Settings;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;
import org.json.JSONObject;

/** Ponte da captura com o app: estado da permissão, abrir o ajuste do Android e entregar os avisos guardados. */
@CapacitorPlugin(name = "Captura")
public class CapturaPlugin extends Plugin {
    private static CapturaPlugin vivo;

    @Override
    public void load() { vivo = this; }

    // com o app aberto, o aviso chega na hora (evento "aviso"); fechado, fica na fila até pendentes()
    static void avisar(JSONObject o) {
        CapturaPlugin p = vivo;
        if (p == null) return;
        try { p.notifyListeners("aviso", JSObject.fromJSONObject(o)); } catch (Exception ignorada) { }
    }

    private boolean ativa() {
        return NotificationManagerCompat.getEnabledListenerPackages(getContext()).contains(getContext().getPackageName());
    }

    @PluginMethod
    public void estado(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ativa", ativa());
        call.resolve(r);
    }

    @PluginMethod
    public void abrirAjustes(PluginCall call) {
        // o aviso "Gasto para anotar" precisa da permissão de notificação (Android 13+); pede junto, antes de ir aos ajustes
        if (android.os.Build.VERSION.SDK_INT >= 33 && androidx.core.content.ContextCompat.checkSelfPermission(getContext(), android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED)
            androidx.core.app.ActivityCompat.requestPermissions(getActivity(), new String[] { android.Manifest.permission.POST_NOTIFICATIONS }, 73);
        Intent i = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS);
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            i = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_DETAIL_SETTINGS);
            i.putExtra(Settings.EXTRA_NOTIFICATION_LISTENER_COMPONENT_NAME, new ComponentName(getContext(), CapturaService.class).flattenToString());
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { getContext().startActivity(i); }
        catch (Exception e) { getContext().startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        call.resolve();
    }

    @PluginMethod
    public void pendentes(PluginCall call) {
        try {
            JSONArray fila = CapturaService.tirarTudo(getContext());
            JSObject r = new JSObject();
            r.put("itens", new JSArray(fila.toString()));
            call.resolve(r);
        } catch (Exception e) { call.reject("Não foi possível ler os avisos guardados."); }
    }
}
