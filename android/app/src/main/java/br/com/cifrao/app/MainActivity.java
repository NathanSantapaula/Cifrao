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
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

public class MainActivity extends BridgeActivity {
    private static final int AUTH = BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL;
    private long saiu = 0; // 0 = acabou de abrir
    static volatile boolean naTela = false; // o aviso de gasto capturado só aparece com o app fora da tela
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

    // ---- proteção ao abrir (digital, senha do celular ou a senha de 4 números do app): só se o cliente ligou; volta rápida (até 1 minuto fora) não pede de novo
    private SharedPreferences prefs() { return getSharedPreferences("cifrao_digital", MODE_PRIVATE); }

    @Override
    public void onStart() {
        super.onStart();
        if (Build.VERSION.SDK_INT >= 30 && prefs().getBoolean("ligada", false) && (saiu == 0 || System.currentTimeMillis() - saiu > 60_000)) travar();
    }

    @Override
    public void onResume() { super.onResume(); naTela = true; getWindow().getDecorView().post(this::marcaNoPrint); }

    @Override
    public void onPause() { super.onPause(); naTela = false; }

    // a marca atrás da câmera: o print não mostra o furo, então o que está desenhado bem atrás dele só aparece no print.
    // Cada celular diz a forma exata do seu (Android 12+): furo redondo leva o Cifrão, no tamanho e no lugar dele; recorte largo leva também o nome. Sem furo, nada
    private android.widget.ImageView marca;
    private int[] marcaCores; // cor do tema de quem usa (nativo.js); null = o azul oficial, que já vem pronto na imagem
    void corDaMarca(int[] cores) { marcaCores = cores; marcaNoPrint(); }
    private void marcaNoPrint() {
        if (Build.VERSION.SDK_INT < 31) return;
        ViewGroup d = (ViewGroup) getWindow().getDecorView(); android.view.WindowInsets in = d.getRootWindowInsets(); android.view.DisplayCutout c = in == null ? null : in.getDisplayCutout();
        if (marca != null) { d.removeView(marca); marca = null; }
        android.graphics.Path furo = c == null ? null : c.getCutoutPath(); if (furo == null) return;
        android.graphics.RectF r = new android.graphics.RectF(); furo.computeBounds(r, true); float dp = getResources().getDisplayMetrics().density;
        if (r.top > 60 * dp || r.height() < 14 * dp || r.width() > 0.7f * d.getWidth()) return; // recorte em outro canto da tela, ou uma forma que não é a da câmera
        boolean larga = r.width() > 2.6f * r.height(), borda = r.top < 2 * dp, recorte = larga && borda; float l, a, y; int desenho; boolean cor = marcaCores != null;
        if (recorte) { l = r.width() * 0.62f; a = Math.min(r.height() * 0.8f, l / 3.6f); y = 0; desenho = cor ? R.drawable.marca_print_recorte_cor : R.drawable.marca_print_recorte; } // colado na borda; muitos afinam para baixo, daí a folga dos lados
        else if (larga) { l = r.width() - 0.1f * r.height(); a = r.height() * 0.9f; y = r.centerY() - a / 2; desenho = l > 3 * a ? (cor ? R.drawable.marca_print_ilha_cor : R.drawable.marca_print_ilha) : cor ? R.drawable.marca_print_ilhacurta_cor : R.drawable.marca_print_ilhacurta; } // duas câmeras: a pílula inteira
        else { a = l = borda ? r.width() * 0.5f : Math.min(r.width(), r.height()) * 0.72f; y = (borda ? r.bottom - r.width() / 2 : r.centerY()) - a / 2; desenho = cor ? R.drawable.marca_print_rosto_cor : R.drawable.marca_print_rosto; } // furo; na borda é gota, ou aparelho que conta a faixa inteira: a câmera é a parte de baixo
        marca = new android.widget.ImageView(this); marca.setImageResource(desenho); if (cor) marca.setBackground(new android.graphics.drawable.GradientDrawable(android.graphics.drawable.GradientDrawable.Orientation.TOP_BOTTOM, marcaCores)); marca.setScaleType(android.widget.ImageView.ScaleType.CENTER_CROP); marca.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        final int raio = Math.round(a * (recorte ? 0.62f : 0.5f)), sobe = recorte ? 2 * raio : 0; marca.setClipToOutline(true); marca.setOutlineProvider(new android.view.ViewOutlineProvider() { @Override public void getOutline(View v, android.graphics.Outline o) { o.setRoundRect(0, -sobe, v.getWidth(), v.getHeight(), raio); } });
        FrameLayout.LayoutParams p = new FrameLayout.LayoutParams(Math.round(l), Math.round(a), android.view.Gravity.TOP | android.view.Gravity.LEFT); p.leftMargin = Math.round(r.centerX() - l / 2); p.topMargin = Math.round(y);
        d.addView(marca, p);
    }

    // barras do sistema na cor do topo e do fim da tela do app (o Android 15+ desenha a faixa com o fundo da janela)
    void barras(int topo, int baixo) {
        android.view.Window w = getWindow(); View d = w.getDecorView();
        androidx.core.view.WindowInsetsCompat in = androidx.core.view.ViewCompat.getRootWindowInsets(d);
        int alto = in == null ? 0 : in.getInsets(androidx.core.view.WindowInsetsCompat.Type.systemBars() | androidx.core.view.WindowInsetsCompat.Type.displayCutout()).top;
        android.graphics.drawable.LayerDrawable ld = new android.graphics.drawable.LayerDrawable(new android.graphics.drawable.Drawable[] { new android.graphics.drawable.ColorDrawable(baixo), new android.graphics.drawable.ColorDrawable(topo) });
        if (Build.VERSION.SDK_INT >= 23) { ld.setLayerGravity(1, android.view.Gravity.TOP | android.view.Gravity.FILL_HORIZONTAL); ld.setLayerHeight(1, Math.max(1, alto)); }
        d.setBackground(ld);
        androidx.core.view.WindowInsetsControllerCompat c = androidx.core.view.WindowCompat.getInsetsController(w, d);
        c.setAppearanceLightStatusBars(androidx.core.graphics.ColorUtils.calculateLuminance(topo) > 0.5);
        c.setAppearanceLightNavigationBars(androidx.core.graphics.ColorUtils.calculateLuminance(baixo) > 0.5);
    }

    @Override
    public void onStop() {
        super.onStop();
        if (!isChangingConfigurations()) saiu = System.currentTimeMillis();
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
