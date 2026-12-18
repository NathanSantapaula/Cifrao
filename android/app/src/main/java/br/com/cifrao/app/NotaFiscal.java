package br.com.cifrao.app;

import android.app.Activity;
import com.getcapacitor.JSObject;
import com.getcapacitor.PluginCall;
import com.google.mlkit.vision.barcode.common.Barcode;
import com.google.mlkit.vision.codescanner.GmsBarcodeScanner;
import com.google.mlkit.vision.codescanner.GmsBarcodeScannerOptions;
import com.google.mlkit.vision.codescanner.GmsBarcodeScanning;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/* Nota fiscal pelo QR (NFC-e): o leitor do Google abre por cima do app (o app não pede a câmera) e devolve o endereço da nota.
   Da chave de acesso sai o mês e o número; a nota offline já traz o valor no próprio QR; a online é lida na página
   pública da Sefaz do estado (só o HTML da nota, nada do cliente é enviado). Se a página não der o valor, o app pede para digitar. */
final class NotaFiscal {
    private static final Pattern CHAVE = Pattern.compile("(\\d{44})");
    private static final Pattern NUM = Pattern.compile("([\\d.]+,\\d{2})");

    static void ler(Activity a, PluginCall call) {
        GmsBarcodeScannerOptions op = new GmsBarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).enableAutoZoom().build();
        GmsBarcodeScanner sc = GmsBarcodeScanning.getClient(a, op);
        sc.startScan()
            .addOnSuccessListener(b -> new Thread(() -> call.resolve(ler(b.getRawValue()))).start())
            .addOnCanceledListener(() -> { JSObject r = new JSObject(); r.put("cancelado", true); call.resolve(r); })
            .addOnFailureListener(e -> { JSObject r = new JSObject(); r.put("erro", "leitor"); call.resolve(r); });
    }

    static JSObject ler(String qr) {
        JSObject r = new JSObject();
        if (qr == null) { r.put("erro", "vazio"); return r; }
        Matcher mc = CHAVE.matcher(qr);
        if (!mc.find()) { r.put("erro", "nao-nota"); return r; }
        String chave = mc.group(1);
        r.put("chave", chave);
        if (!"65".equals(chave.substring(20, 22))) { r.put("erro", "nao-nota"); return r; } // modelo 65 = NFC-e
        r.put("ano", 2000 + Integer.parseInt(chave.substring(2, 4)));
        r.put("mes", Integer.parseInt(chave.substring(4, 6)));
        // offline (contingência): p=chave|versão|ambiente|dia|valor|...
        String[] p = qr.substring(qr.indexOf(chave)).split("\\|");
        if (p.length >= 5 && p[4].length() <= 10 && p[4].matches("\\d+(\\.\\d{1,2})?") && p[3].matches("\\d{1,2}")) { r.put("valor", Double.parseDouble(p[4])); r.put("dia", Integer.parseInt(p[3])); }
        if (!qr.startsWith("http")) return r;
        try {
            String h = baixar(qr);
            if (!r.has("valor")) {
                Double v = valorDepois(h, "Valor a pagar"); if (v == null) v = valorDepois(h, "Valor total"); if (v == null) v = valorDepois(h, "vNF");
                if (v != null) r.put("valor", v);
            }
            Matcher ml = Pattern.compile("id=\"u20\"[^>]*>\\s*([^<]{2,80})").matcher(h);
            if (!ml.find()) ml = Pattern.compile("class=\"txtTopo\"[^>]*>\\s*([^<]{2,80})").matcher(h);
            if (ml.find(0)) r.put("loja", limpa(ml.group(1)));
            Matcher md = Pattern.compile("Emiss[ãa]o:?\\s*(?:</[^>]+>\\s*)*(\\d{2})/(\\d{2})/(\\d{4})").matcher(h);
            if (md.find()) { r.put("dia", Integer.parseInt(md.group(1))); r.put("mes", Integer.parseInt(md.group(2))); r.put("ano", Integer.parseInt(md.group(3))); }
        } catch (Exception e) { r.put("pagina", "falhou"); }
        return r;
    }

    private static Double valorDepois(String h, String rotulo) {
        int i = h.indexOf(rotulo); if (i < 0) return null;
        Matcher m = NUM.matcher(h.substring(i, Math.min(h.length(), i + 400)).replaceAll("<[^>]+>", " "));
        return m.find() ? Double.parseDouble(m.group(1).replace(".", "").replace(",", ".")) : null;
    }

    private static String limpa(String s) { return s.replace("&amp;", "&").replaceAll("\\s+", " ").trim(); }

    private static String baixar(String u) throws Exception {
        for (int salto = 0; salto < 4; salto++) {
            HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
            c.setConnectTimeout(8000); c.setReadTimeout(10000); c.setInstanceFollowRedirects(false);
            c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android) AppleWebKit/537.36 Mobile");
            int st = c.getResponseCode();
            if (st >= 300 && st < 400 && c.getHeaderField("Location") != null) { u = new URL(new URL(u), c.getHeaderField("Location")).toString(); continue; }
            try (InputStream in = c.getInputStream()) {
                ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
                while ((n = in.read(buf)) > 0 && b.size() < 2_000_000) b.write(buf, 0, n);
                String ct = String.valueOf(c.getContentType()).toLowerCase();
                return new String(b.toByteArray(), ct.contains("iso-8859-1") || ct.contains("windows-1252") ? StandardCharsets.ISO_8859_1 : StandardCharsets.UTF_8);
            }
        }
        throw new Exception("redirecionamentos demais");
    }
}
