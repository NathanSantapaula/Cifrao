package br.com.cifrao.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import androidx.core.app.NotificationCompat;

/* Lembrete de contas (agendado por NativoPlugin.lembretes): mostra a notificação sem valores; tocar abre o app no Início. */
public class LembreteReceiver extends BroadcastReceiver {
    static final String CANAL = "contas";

    static void canal(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationChannel ch = new NotificationChannel(CANAL, "Contas do mês", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Lembrete das contas a pagar no começo do mês");
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        canal(c);
        Intent abrir = new Intent(Intent.ACTION_VIEW, Uri.parse("cifrao://abrir/inicio"), c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        NotificationCompat.Builder n = new NotificationCompat.Builder(c, CANAL)
            .setSmallIcon(R.drawable.ic_stat_cifrao)
            .setColor(0xFF1C3CF0)
            .setContentTitle(i.getStringExtra("titulo"))
            .setContentText(i.getStringExtra("corpo"))
            .setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 20, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        try { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(i.getIntExtra("nid", 1), n.build()); }
        catch (SecurityException e) { /* o cliente não deu permissão de notificação */ }
    }
}
