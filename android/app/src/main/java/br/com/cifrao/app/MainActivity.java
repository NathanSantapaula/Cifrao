package br.com.cifrao.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(CapturaPlugin.class); // captura de gastos pelas notificações (plugin do próprio app)
        super.onCreate(savedInstanceState);
    }
}
