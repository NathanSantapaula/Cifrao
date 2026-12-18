package br.com.cifrao.app;

import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import androidx.appcompat.app.AlertDialog;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

public class MainActivity extends BridgeActivity {
    private static final int AUTH = BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL;
    private long saiu = 0; // 0 = acabou de abrir
    private View trava;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(CapturaPlugin.class); // captura de gastos pelas notificações (plugin do próprio app)
        registerPlugin(NativoPlugin.class); // vibração, lembretes, widget, compartilhar e digital
        super.onCreate(savedInstanceState);
        receber(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        receber(intent);
    }

    // "Compartilhar" de outro app: texto (aviso de compra) ou arquivo (extrato, comprovante) seguem para o app
    private void receber(Intent i) {
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        Uri u = i.getParcelableExtra(Intent.EXTRA_STREAM);
        String texto = i.getStringExtra(Intent.EXTRA_TEXT);
        setIntent(new Intent(this, MainActivity.class)); // não repetir o mesmo compartilhamento ao recriar a tela
        if (u == null) { if (texto != null) { JSObject o = new JSObject(); o.put("tipo", "texto"); o.put("texto", texto); NativoPlugin.compartilhou(o); } return; }
        new Thread(() -> {
            JSObject o = new JSObject(); o.put("tipo", "arquivo");
            try (InputStream in = getContentResolver().openInputStream(u)) {
                ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[65536]; int n;
                while ((n = in.read(buf)) > 0) { b.write(buf, 0, n); if (b.size() > 8 * 1024 * 1024) { o.put("erro", "grande"); break; } }
                if (!o.has("erro")) o.put("base64", Base64.encodeToString(b.toByteArray(), Base64.NO_WRAP));
                o.put("nome", nome(u)); o.put("mime", getContentResolver().getType(u));
            } catch (Exception e) { o.put("erro", "leitura"); }
            runOnUiThread(() -> NativoPlugin.compartilhou(o));
        }).start();
    }

    private String nome(Uri u) {
        try (Cursor c = getContentResolver().query(u, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)) {
            if (c != null && c.moveToFirst()) return c.getString(0);
        } catch (Exception ignorada) { }
        return "arquivo";
    }

    // ---- digital (ou senha do celular) ao abrir: só se o cliente aceitou; volta rápida (até 1 minuto fora) não pede de novo
    private SharedPreferences prefs() { return getSharedPreferences("cifrao_digital", MODE_PRIVATE); }

    @Override
    public void onStart() {
        super.onStart();
        if (Build.VERSION.SDK_INT >= 30 && prefs().getBoolean("ligada", false) && (saiu == 0 || System.currentTimeMillis() - saiu > 60_000)) travar();
    }

    @Override
    public void onStop() {
        super.onStop();
        if (!isChangingConfigurations()) saiu = System.currentTimeMillis();
    }

    void oferecerDigital() {
        if (Build.VERSION.SDK_INT < 30 || prefs().getBoolean("perguntou", false)) return;
        BiometricManager bm = getSystemService(BiometricManager.class);
        if (bm == null || bm.canAuthenticate(AUTH) != BiometricManager.BIOMETRIC_SUCCESS) return;
        prefs().edit().putBoolean("perguntou", true).apply();
        new AlertDialog.Builder(this)
            .setTitle("Proteger o Cifrão?")
            .setMessage("Ao abrir o app, ele pede a sua digital ou a senha do celular. Assim só você vê os seus números.")
            .setNegativeButton("Agora não", null)
            .setPositiveButton("Proteger", (d, w) -> pedir(() -> prefs().edit().putBoolean("ligada", true).apply()))
            .show();
    }

    // capa da marca enquanto o app desenha a trava com o Cifrão (nativo.js); sai quando ela aparece (liberarCapa)
    boolean travado = false;

    private void travar() {
        travado = true;
        if (trava == null) {
            FrameLayout f = new FrameLayout(this); f.setBackgroundResource(R.drawable.atalho_fundo); f.setClickable(true);
            ((ViewGroup) findViewById(android.R.id.content)).addView(f, new ViewGroup.LayoutParams(-1, -1));
            trava = f;
        }
        NativoPlugin.avisar("travar", new JSObject());
    }

    void liberarCapa() {
        View v = trava; trava = null;
        if (v != null) v.animate().alpha(0f).setDuration(180).withEndAction(() -> ((ViewGroup) v.getParent()).removeView(v)).start();
    }

    // o app pede a digital: responde ok ou não; cada dedo errado avisa na hora ("travaFalhou") para o Cifrão reagir
    void desbloquear(com.getcapacitor.PluginCall call) {
        pedir(() -> { travado = false; liberarCapa(); JSObject r = new JSObject(); r.put("ok", true); call.resolve(r); },
              () -> { JSObject r = new JSObject(); r.put("ok", false); call.resolve(r); });
    }

    private void pedir(Runnable ok) { pedir(ok, null); }

    private void pedir(Runnable ok, Runnable falhou) {
        if (Build.VERSION.SDK_INT < 30) { if (ok != null) ok.run(); return; }
        new BiometricPrompt.Builder(this)
            .setTitle("Desbloquear o Cifrão")
            .setSubtitle("Seus números ficam só com você")
            .setAllowedAuthenticators(AUTH)
            .build()
            .authenticate(new CancellationSignal(), getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
                @Override
                public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { if (ok != null) ok.run(); }
                @Override
                public void onAuthenticationFailed() { NativoPlugin.avisar("travaFalhou", new JSObject()); }
                @Override
                public void onAuthenticationError(int codigo, CharSequence msg) { if (falhou != null) falhou.run(); }
            });
    }
}
