package br.com.cifrao.app;

import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import com.getcapacitor.JSObject;
import java.util.ArrayList;

/* Fala para texto com o reconhecedor do próprio Android (o WebView não tem SpeechRecognition). Uma instância por fala, sempre na thread principal.
   Conta ao app pelo evento "voz": inicio, som, texto (final ou não) e, por último, fim ou erro, com os nomes de erro do navegador. O som não é gravado. */
class Fala implements RecognitionListener {
    interface Saida { void diz(JSObject o); }

    final int id;
    private final SpeechRecognizer sr;
    private final Saida sai;
    private final Handler h = new Handler(Looper.getMainLooper());
    private String ult = ""; // o que já foi entendido: vale se o Android encerrar sem mandar o texto final
    private long somEm = 0;
    private boolean viva = true;

    Fala(Context c, int id, String lang, Saida sai) {
        this.id = id; this.sai = sai;
        sr = SpeechRecognizer.createSpeechRecognizer(c);
        sr.setRecognitionListener(this);
        sr.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
            .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
            .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
            .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, c.getPackageName()));
        espera(10_000); // nem começou: o reconhecedor do aparelho não respondeu
    }

    // a pessoa tocou para encerrar (ou saiu do app): vale o que ela já falou
    void para() { if (!viva) return; sr.stopListening(); espera(3_000); }

    // saiu da tela: joga fora, sem mais avisos
    void cancela() { if (!viva) return; solta(); }

    private void espera(long ms) { h.removeCallbacksAndMessages(null); h.postDelayed(() -> conclui("no-speech"), ms); }

    private void solta() { viva = false; h.removeCallbacksAndMessages(null); try { sr.destroy(); } catch (Exception ignorada) { } }

    private void manda(String tipo, String chave, Object valor) {
        JSObject o = new JSObject(); o.put("id", id); o.put("tipo", tipo); if (chave != null) o.put(chave, valor); sai.diz(o);
    }

    private void texto(String t, boolean fim) {
        JSObject o = new JSObject(); o.put("id", id); o.put("tipo", "texto"); o.put("texto", t); o.put("final", fim); sai.diz(o);
    }

    // com algo entendido, entrega; sem nada, diz o porquê
    private void conclui(String erro) {
        if (!viva) return;
        solta();
        if (!ult.isEmpty()) { texto(ult, true); manda("fim", null, null); } else manda("erro", "erro", erro);
    }

    private static String primeiro(Bundle b) {
        ArrayList<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return l == null || l.isEmpty() || l.get(0) == null ? "" : l.get(0).trim();
    }

    @Override public void onReadyForSpeech(Bundle p) { if (viva) { espera(65_000); manda("inicio", null, null); } }
    @Override public void onBeginningOfSpeech() { if (viva) manda("som", null, null); }
    @Override public void onRmsChanged(float db) { long t = System.currentTimeMillis(); if (viva && db > 4 && t - somEm > 150) { somEm = t; manda("som", null, null); } }
    @Override public void onBufferReceived(byte[] b) { }
    @Override public void onEndOfSpeech() { if (viva) espera(6_000); }
    @Override public void onEvent(int tipo, Bundle p) { }
    @Override public void onPartialResults(Bundle b) { String t = primeiro(b); if (viva && !t.isEmpty() && !t.equals(ult)) { ult = t; texto(t, false); } }
    @Override public void onResults(Bundle b) { String t = primeiro(b); if (!t.isEmpty()) ult = t; conclui("no-speech"); }

    @Override public void onError(int e) {
        switch (e) {
            case SpeechRecognizer.ERROR_NO_MATCH: case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: conclui("no-speech"); break;
            case SpeechRecognizer.ERROR_NETWORK: case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: case SpeechRecognizer.ERROR_SERVER: case SpeechRecognizer.ERROR_SERVER_DISCONNECTED: conclui("network"); break;
            case SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED: case SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE: conclui("language-not-supported"); break;
            default: conclui("audio-capture"); // aparelho ocupado, microfone em uso ou o app de voz do aparelho sem microfone
        }
    }
}
