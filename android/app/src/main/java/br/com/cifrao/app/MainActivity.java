package br.com.cifrao.app;

import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.graphics.Color;
import android.graphics.Typeface;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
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

    private int dp(float v) { return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics())); }

    private void travar() {
        if (trava != null) return;
        FrameLayout f = new FrameLayout(this); f.setBackgroundResource(R.drawable.atalho_fundo); f.setClickable(true);
        LinearLayout col = new LinearLayout(this); col.setOrientation(LinearLayout.VERTICAL); col.setGravity(Gravity.CENTER_HORIZONTAL);
        ImageView ic = new ImageView(this); ic.setImageResource(R.drawable.w_marca); col.addView(ic, new LinearLayout.LayoutParams(dp(88), dp(88)));
        TextView t = new TextView(this); t.setText("Cifrão protegido"); t.setTextColor(Color.WHITE); t.setTextSize(22); t.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        LinearLayout.LayoutParams lt = new LinearLayout.LayoutParams(-2, -2); lt.topMargin = dp(22); col.addView(t, lt);
        TextView s = new TextView(this); s.setText("Use a sua digital ou a senha do celular"); s.setTextColor(0xB3FFFFFF); s.setTextSize(14);
        LinearLayout.LayoutParams ls = new LinearLayout.LayoutParams(-2, -2); ls.topMargin = dp(6); col.addView(s, ls);
        TextView b = new TextView(this); b.setText("Desbloquear"); b.setTextColor(0xFF0B1A8F); b.setTextSize(16); b.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        b.setGravity(Gravity.CENTER); b.setBackgroundResource(R.drawable.w_pilula); b.setOnClickListener(v -> pedir(null));
        LinearLayout.LayoutParams lb = new LinearLayout.LayoutParams(dp(220), dp(52)); lb.topMargin = dp(36); col.addView(b, lb);
        f.addView(col, new FrameLayout.LayoutParams(-2, -2, Gravity.CENTER));
        ((ViewGroup) findViewById(android.R.id.content)).addView(f, new ViewGroup.LayoutParams(-1, -1));
        trava = f;
        f.post(() -> pedir(null));
    }

    private void pedir(Runnable ok) {
        if (Build.VERSION.SDK_INT < 30) return;
        new BiometricPrompt.Builder(this)
            .setTitle("Desbloquear o Cifrão")
            .setSubtitle("Seus números ficam só com você")
            .setAllowedAuthenticators(AUTH)
            .build()
            .authenticate(new CancellationSignal(), getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
                @Override
                public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) {
                    if (ok != null) ok.run();
                    View v = trava; trava = null;
                    if (v != null) v.animate().alpha(0f).scaleX(1.06f).scaleY(1.06f).setDuration(260).withEndAction(() -> ((ViewGroup) v.getParent()).removeView(v)).start();
                }
            });
    }
}
