package br.com.cifrao.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.speech.SpeechRecognizer;
import android.view.HapticFeedbackConstants;
import android.view.View;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;
import org.json.JSONObject;

/* O que o Android dá de nativo ao Cifrão (mesmo nome do plugin do iPhone, "Nativo"): vibração de verdade, lembretes de contas,
   dados do widget, o que o cliente compartilhou com o app e o convite para proteger o app com a digital. */
@CapacitorPlugin(name = "Nativo", permissions = {
    @Permission(alias = "microfone", strings = { Manifest.permission.RECORD_AUDIO }),
    @Permission(alias = "avisos", strings = { "android.permission.POST_NOTIFICATIONS" })
})
public class NativoPlugin extends Plugin {
    private static NativoPlugin vivo;
    static JSObject pendente; // compartilhado antes do app estar pronto

    @Override
    public void load() { vivo = this; }

    // MainActivity recebeu um texto ou arquivo pelo "Compartilhar": entrega agora (app aberto) ou guarda para compartilhado()
    static void compartilhou(JSObject o) {
        pendente = o;
        NativoPlugin p = vivo;
        if (p != null && p.hasListeners("compartilhou")) { pendente = null; p.notifyListeners("compartilhou", o); }
    }

    static void avisar(String evento, JSObject o) {
        NativoPlugin p = vivo;
        if (p != null) p.notifyListeners(evento, o);
    }

    // ---- permissões: a tela do Cifrão nos Ajustes do celular e o estado de cada uma
    @PluginMethod
    public void ajustes(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getContext().getPackageName(), null));
        try { getContext().startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); call.resolve(); }
        catch (Exception e) { call.reject("não deu para abrir os Ajustes"); }
    }

    // qual: "microfone" ou "avisos". Com pede, o Android pergunta (se ainda puder); devolve granted, denied ou prompt, os nomes do navegador
    @PluginMethod
    public void permissao(PluginCall call) {
        String q = qual(call);
        if (Boolean.TRUE.equals(call.getBoolean("pede", false)) && !"granted".equals(estadoDe(q)) && !("avisos".equals(q) && Build.VERSION.SDK_INT < 33)) requestPermissionForAlias(q, call, "permissaoVolta");
        else permissaoVolta(call);
    }

    @PermissionCallback
    private void permissaoVolta(PluginCall call) { JSObject r = new JSObject(); r.put("estado", estadoDe(qual(call))); call.resolve(r); }

    private static String qual(PluginCall call) { return "avisos".equals(call.getString("qual")) ? "avisos" : "microfone"; }

    private String estadoDe(String q) {
        boolean avisos = "avisos".equals(q);
        if (avisos && NotificationManagerCompat.from(getContext()).areNotificationsEnabled()) return "granted";
        if (avisos && Build.VERSION.SDK_INT < 33) return "denied"; // antes do Android 13 não há pergunta: só os Ajustes
        PermissionState e = getPermissionState(q);
        if (e == PermissionState.GRANTED) return avisos ? "denied" : "granted"; // avisos permitidos, mas desligados nos Ajustes
        return e == PermissionState.DENIED ? "denied" : "prompt";
    }

    // ---- fala para texto (Fala.java): o app usa como o SpeechRecognition do navegador (FalaNativa, em microfone.js)
    private Fala fala;
    private int falaPedida = 0; // some se a pessoa saiu enquanto o celular perguntava

    @PluginMethod
    public void ouvir(PluginCall call) {
        falaPedida = call.getInt("id", 0);
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) { call.reject("sem reconhecimento de fala", "language-not-supported"); return; }
        if ("granted".equals(estadoDe("microfone"))) ouvirVolta(call); else requestPermissionForAlias("microfone", call, "ouvirVolta");
    }

    @PermissionCallback
    private void ouvirVolta(PluginCall call) {
        if (!"granted".equals(estadoDe("microfone"))) { call.reject("microfone recusado", "not-allowed"); return; }
        int id = call.getInt("id", 0);
        getActivity().runOnUiThread(() -> {
            if (falaPedida != id) { call.resolve(); return; }
            if (fala != null) fala.cancela();
            try { fala = new Fala(getContext(), id, call.getString("lang", "pt-BR"), (o) -> notifyListeners("voz", o)); call.resolve(); }
            catch (Exception e) { fala = null; call.reject("microfone ocupado", "audio-capture"); }
        });
    }

    @PluginMethod
    public void pararOuvir(PluginCall call) {
        int id = call.getInt("id", 0); boolean cancela = Boolean.TRUE.equals(call.getBoolean("cancela", false));
        if (falaPedida == id) falaPedida = 0;
        getActivity().runOnUiThread(() -> { if (fala != null && fala.id == id) { if (cancela) fala.cancela(); else fala.para(); } call.resolve(); });
    }

    // saiu do app: o microfone para na hora, e vale o que já foi falado
    @Override
    protected void handleOnPause() { super.handleOnPause(); if (fala != null) fala.para(); }

    @Override
    protected void handleOnDestroy() { if (fala != null) fala.cancela(); super.handleOnDestroy(); }

    // a janela de estrelas do Google Play por cima do app (o Google decide se aparece e não conta o que a pessoa fez)
    @PluginMethod
    public void avaliar(PluginCall call) {
        ReviewManager m = ReviewManagerFactory.create(getContext());
        m.requestReviewFlow().addOnCompleteListener(t -> {
            if (!t.isSuccessful()) { call.resolve(); return; }
            m.launchReviewFlow(getActivity(), t.getResult()).addOnCompleteListener(x -> call.resolve());
        });
    }

    // trava com o Cifrão: o app pergunta se está travado ao carregar, avisa quando a tela dele apareceu e pede a digital
    @PluginMethod
    public void travaEstado(PluginCall call) {
        JSObject r = new JSObject(); r.put("travado", getActivity() instanceof MainActivity && ((MainActivity) getActivity()).travado); call.resolve(r);
    }

    @PluginMethod
    public void travaPronta(PluginCall call) {
        getActivity().runOnUiThread(() -> { if (getActivity() instanceof MainActivity) ((MainActivity) getActivity()).liberarCapa(); call.resolve(); });
    }

    @PluginMethod
    public void desbloquear(PluginCall call) {
        getActivity().runOnUiThread(() -> { if (getActivity() instanceof MainActivity) ((MainActivity) getActivity()).desbloquear(call); else call.resolve(); });
    }

    // a marca dos prints na cor do tema: duas cores (de cima e de baixo) ou nenhuma, para o azul oficial
    @PluginMethod
    public void marca(PluginCall call) {
        int[] c = null;
        try { if (call.getString("b") != null) c = new int[] { android.graphics.Color.parseColor(call.getString("a")), android.graphics.Color.parseColor(call.getString("b")) }; } catch (Exception e) { /* cor ilegível: fica o azul */ }
        final int[] cores = c;
        getActivity().runOnUiThread(() -> { if (getActivity() instanceof MainActivity) ((MainActivity) getActivity()).corDaMarca(cores); call.resolve(); });
    }

    @PluginMethod
    public void barras(PluginCall call) {
        try {
            int topo = android.graphics.Color.parseColor(call.getString("topo", "#02040F")), baixo = android.graphics.Color.parseColor(call.getString("baixo", "#02040F"));
            getActivity().runOnUiThread(() -> { if (getActivity() instanceof MainActivity) ((MainActivity) getActivity()).barras(topo, baixo); call.resolve(); });
        } catch (Exception e) { call.resolve(); }
    }

    // ícone da tela inicial: liga o alias .Icone<Id> pedido (id vazio = Padrao) e desliga os outros; sem id só diz qual está ligado.
    // Os aliases vêm do manifesto, então ícone novo não muda este código.
    @PluginMethod
    public void icone(PluginCall call) {
        PackageManager pm = getContext().getPackageManager(); String pkg = getContext().getPackageName(); String base = pkg + ".Icone";
        String id = call.getString("id"); String quer = id == null ? null : base + (id.isEmpty() ? "Padrao" : id.substring(0, 1).toUpperCase() + id.substring(1));
        try {
            android.content.pm.ActivityInfo[] acts = pm.getPackageInfo(pkg, PackageManager.GET_ACTIVITIES | PackageManager.MATCH_DISABLED_COMPONENTS).activities;
            boolean existe = false; for (android.content.pm.ActivityInfo a : acts) if (a.name.equals(quer)) existe = true;
            if (quer != null && !existe) { call.reject("ícone desconhecido"); return; }
            String atual = "";
            for (android.content.pm.ActivityInfo a : acts) {
                if (!a.name.startsWith(base)) continue;
                android.content.ComponentName cn = new android.content.ComponentName(pkg, a.name);
                if (quer != null) pm.setComponentEnabledSetting(cn, a.name.equals(quer) ? PackageManager.COMPONENT_ENABLED_STATE_ENABLED : PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
                int st = pm.getComponentEnabledSetting(cn);
                if (st == PackageManager.COMPONENT_ENABLED_STATE_ENABLED || (st == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && a.enabled)) atual = a.name.substring(base.length());
            }
            JSObject r = new JSObject(); r.put("atual", "Padrao".equals(atual) ? "" : atual.toLowerCase()); call.resolve(r);
        } catch (Exception e) { call.reject("não deu para trocar o ícone"); }
    }

    // permissão de notificação (Android 13+), pedida quando o cliente liga a captura de gastos
    @PluginMethod
    public void pedirAvisos(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            ActivityCompat.requestPermissions(getActivity(), new String[] { Manifest.permission.POST_NOTIFICATIONS }, 72);
        call.resolve();
    }

    // nota fiscal: abre o leitor de QR do Google (sem pedir câmera ao app) e lê o valor, a loja e a data da NFC-e
    @PluginMethod
    public void lerNota(PluginCall call) {
        NotaFiscal.ler(getActivity(), call);
    }

    @PluginMethod
    public void compartilhado(PluginCall call) {
        JSObject r = pendente != null ? pendente : new JSObject(); pendente = null; call.resolve(r);
    }

    // no Android a barra e os botões são os do Cifrão (HTML): nada a fazer, existe para o mesmo código servir aos dois sistemas
    @PluginMethod
    public void estado(PluginCall call) { call.resolve(); }

    @PluginMethod
    public void vibrar(PluginCall call) {
        String f = call.getString("forca", "leve");
        int k = "selecao".equals(f) ? HapticFeedbackConstants.CLOCK_TICK : "media".equals(f) ? HapticFeedbackConstants.VIRTUAL_KEY : HapticFeedbackConstants.KEYBOARD_TAP;
        getActivity().runOnUiThread(() -> {
            View v = getActivity().getWindow().getDecorView();
            v.performHapticFeedback(k);
            call.resolve();
        });
    }

    @PluginMethod
    public void widget(PluginCall call) {
        CifraoWidget.salvar(getContext(), call.getData().toString());
        call.resolve();
    }

    // proteção escolhida no app: o Android só guarda se está ligada (a trava em si é desenhada pelo app)
    @PluginMethod
    public void travaConfig(PluginCall call) {
        getContext().getSharedPreferences("cifrao_digital", Context.MODE_PRIVATE).edit().putBoolean("ligada", Boolean.TRUE.equals(call.getBoolean("ligada", false))).apply();
        call.resolve();
    }

    // dá para usar digital ou senha do celular? (dedo = tem digital cadastrada)
    @PluginMethod
    public void biometriaDisponivel(PluginCall call) {
        JSObject r = new JSObject(); boolean ok = false, dedo = false;
        if (Build.VERSION.SDK_INT >= 30) {
            android.hardware.biometrics.BiometricManager bm = getContext().getSystemService(android.hardware.biometrics.BiometricManager.class);
            if (bm != null) {
                ok = bm.canAuthenticate(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK | android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL) == android.hardware.biometrics.BiometricManager.BIOMETRIC_SUCCESS;
                dedo = bm.canAuthenticate(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK) == android.hardware.biometrics.BiometricManager.BIOMETRIC_SUCCESS;
            }
        }
        r.put("ok", ok); r.put("dedo", dedo); call.resolve(r);
    }

    // a senha de 4 números do app acertou: destrava
    @PluginMethod
    public void travaLiberada(PluginCall call) {
        getActivity().runOnUiThread(() -> { if (getActivity() instanceof MainActivity) { ((MainActivity) getActivity()).travado = false; ((MainActivity) getActivity()).liberarCapa(); } call.resolve(); });
    }

    // lembretes locais (sem servidor): troca todos os agendados pelos recebidos; cada um vira um alarme que mostra a notificação
    @PluginMethod
    public void lembretes(PluginCall call) {
        Context c = getContext();
        JSArray itens = call.getArray("itens", new JSArray());
        if (itens.length() > 0 && Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            ActivityCompat.requestPermissions(getActivity(), new String[] { Manifest.permission.POST_NOTIFICATIONS }, 71);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        SharedPreferences p = c.getSharedPreferences("cifrao_lembretes", Context.MODE_PRIVATE);
        for (String id : p.getString("ids", "").split(",")) if (!id.isEmpty()) am.cancel(pi(c, id, null, null));
        StringBuilder ids = new StringBuilder();
        try {
            for (int i = 0; i < itens.length(); i++) {
                JSONObject it = itens.getJSONObject(i);
                String id = it.getString("id"); long quando = it.getLong("quando");
                if (quando <= System.currentTimeMillis()) continue;
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, quando, pi(c, id, it.optString("titulo"), it.optString("corpo")));
                ids.append(id).append(',');
            }
        } catch (Exception e) { call.reject("lembrete inválido"); return; }
        p.edit().putString("ids", ids.toString()).putString("itens", itens.toString()).apply();
        LembreteReceiver.canal(c);
        call.resolve();
    }

    // shortcut: os alarmes somem se o celular reiniciar; o app reagenda ao abrir. Se pedirem lembrete sem abrir o app, ouvir BOOT_COMPLETED
    static PendingIntent pi(Context c, String id, String titulo, String corpo) {
        Intent i = new Intent(c, LembreteReceiver.class).setAction("lembrete:" + id).putExtra("nid", id.hashCode());
        if (titulo != null) i.putExtra("titulo", titulo).putExtra("corpo", corpo);
        return PendingIntent.getBroadcast(c, id.hashCode(), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
