package br.com.cifrao.app;

import android.app.PendingIntent;
import android.content.Intent;
import android.graphics.drawable.Icon;
import android.net.Uri;
import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

/* Botão "Novo gasto" no painel rápido (junto do Wi-Fi e da lanterna): abre o app direto no formulário de gasto. */
public class NovoGastoTile extends TileService {
    @Override
    public void onStartListening() {
        Tile t = getQsTile(); if (t == null) return;
        t.setState(Tile.STATE_INACTIVE);
        t.setLabel(getString(R.string.tile_gasto));
        t.setIcon(Icon.createWithResource(this, R.drawable.ic_mais));
        t.updateTile();
    }

    @Override
    public void onClick() {
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("cifrao://abrir/gasto"), this, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        Runnable vai = () -> {
            if (Build.VERSION.SDK_INT >= 34) startActivityAndCollapse(PendingIntent.getActivity(this, 10, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
            else startActivityAndCollapse(i);
        };
        if (isLocked()) unlockAndRun(vai); else vai.run();
    }
}
