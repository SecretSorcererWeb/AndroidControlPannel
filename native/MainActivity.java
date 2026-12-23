package com.dev.androidcontrolpannel;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.net.nsd.NsdManager;
import android.net.nsd.NsdServiceInfo;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.app.RemoteInput;
import com.getcapacitor.BridgeActivity;
import io.github.muntashirakon.adb.AbsAdbConnectionManager;
import io.github.muntashirakon.adb.AdbPairingRequiredException;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.cert.Certificate;
import java.util.concurrent.Executors;

public class MainActivity extends BridgeActivity {

    private NsdManager nsdManager;
    private NsdManager.DiscoveryListener discoveryListener;
    private int detectedPairingPort = 0;
    private boolean pendingOpenDevOptions = false;

    private static final String CHANNEL_ID = "adb_pairing_channel";
    private static final String KEY_PAIRING_CODE = "key_pairing_code";
    private static final String ACTION_PAIRING_REPLY = "com.dev.androidcontrolpannel.PAIRING_REPLY";

    public native String execNativeShell(String command);

    static {
        System.loadLibrary("androidcontrolpannel");
    }

        private final BroadcastReceiver pairingReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            Bundle remoteInput = RemoteInput.getResultsFromIntent(intent);
            if (remoteInput == null) return;
            CharSequence codeSeq = remoteInput.getCharSequence(KEY_PAIRING_CODE);
            if (codeSeq == null) return;
            String code = codeSeq.toString().trim();

            if (detectedPairingPort <= 0 || code.length() != 6 || !code.matches("\\d{6}")) {
                showPairingNotification(detectedPairingPort, "Código de depuração Wi-Fi inválido ou inexistente");
                return;
            }

            int port = detectedPairingPort;
            Executors.newSingleThreadExecutor().execute(() -> {
                try {
                    AdbManagerImpl manager = AdbManagerImpl.getInstance(getApplicationContext());
                    boolean ok = manager.pair("127.0.0.1", port, code);
                    if (ok) {
                        stopMdnsDiscovery();
                        showResultNotification("Dispositivo pareado com sucesso", "Depuração Wi-Fi ativa na porta " + port);
                        if (getBridge() != null && getBridge().getWebView() != null) {
                            getBridge().getWebView().post(() ->
                                getBridge().getWebView().evaluateJavascript("onNativePairedSuccess(" + port + ", '" + code + "')", null)
                            );
                        }
                    } else {
                        showPairingNotification(port, "Código de depuração Wi-Fi inválido ou inexistente");
                    }
                } catch (Exception e) {
                    showPairingNotification(port, "Código de depuração Wi-Fi inválido ou inexistente");
                }
            });
        }
    };


    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerBridgeInterface();
        super.onCreate(savedInstanceState);
        createNotificationChannel();

        IntentFilter filter = new IntentFilter(ACTION_PAIRING_REPLY);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(pairingReceiver, filter, RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(pairingReceiver, filter);
        }
    }

    @Override
    public void load() {
        super.load();
        registerBridgeInterface();
    }

    private void registerBridgeInterface() {
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new AndroidNativeBridge(), "AndroidBridge");
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == 101 && pendingOpenDevOptions) {
            pendingOpenDevOptions = false;
            launchDevOptionsAndDiscovery();
        }
    }

    private void launchDevOptionsAndDiscovery() {
        startMdnsDiscovery();
        Intent intent = new Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(intent);
    }

    public class AndroidNativeBridge {
        @JavascriptInterface
        public boolean isPackageInstalled(String packageName) {
            try {
                getPackageManager().getPackageInfo(packageName, 0);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String runShell(String cmd) {
            return execNativeShell(cmd);
        }

        @JavascriptInterface
        public void startWirelessPairing() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                    checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    pendingOpenDevOptions = true;
                    ActivityCompat.requestPermissions(MainActivity.this, new String[]{Manifest.permission.POST_NOTIFICATIONS}, 101);
                } else {
                    launchDevOptionsAndDiscovery();
                }
            });
        }
    }

    private void startMdnsDiscovery() {
        nsdManager = (NsdManager) getSystemService(Context.NSD_SERVICE);
        discoveryListener = new NsdManager.DiscoveryListener() {
            @Override public void onDiscoveryStarted(String regType) {}
            @Override public void onServiceFound(NsdServiceInfo service) {
                if (service.getServiceType().contains("_adb-tls-pairing")) {
                    nsdManager.resolveService(service, new NsdManager.ResolveListener() {
                        @Override public void onResolveFailed(NsdServiceInfo serviceInfo, int errorCode) {}
                        @Override public void onServiceResolved(NsdServiceInfo serviceInfo) {
                            detectedPairingPort = serviceInfo.getPort();
                            showPairingNotification(detectedPairingPort, null);
                        }
                    });
                }
            }
            @Override public void onServiceLost(NsdServiceInfo serviceInfo) {}
            @Override public void onDiscoveryStopped(String serviceType) {}
            @Override public void onStartDiscoveryFailed(String serviceType, int errorCode) {}
            @Override public void onStopDiscoveryFailed(String serviceType, int errorCode) {}
        };
        try {
            nsdManager.discoverServices("_adb-tls-pairing._tcp", NsdManager.PROTOCOL_DNS_SD, discoveryListener);
        } catch (Exception ignored) {}
        showPairingNotification(0, null);
    }

    private void stopMdnsDiscovery() {
        try {
            if (discoveryListener != null) nsdManager.stopServiceDiscovery(discoveryListener);
        } catch (Exception ignored) {}
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "Pareamento ADB", NotificationManager.IMPORTANCE_HIGH);
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            nm.createNotificationChannel(channel);
        }
    }

         private void showPairingNotification(int port, String customStatus) {
        RemoteInput remoteInput = new RemoteInput.Builder(KEY_PAIRING_CODE)
            .setLabel("Digite o código de 6 dígitos")
            .build();

        Intent replyIntent = new Intent(ACTION_PAIRING_REPLY).setPackage(getPackageName());
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE
            : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent replyPendingIntent = PendingIntent.getBroadcast(this, 0, replyIntent, flags);

        NotificationCompat.Action action = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_dialog_info,
            "Inserir código",
            replyPendingIntent
        ).addRemoteInput(remoteInput).build();

        String title = customStatus != null ? customStatus
            : (port > 0 ? "Depuração encontrada (Porta " + port + ")" : "Aguardando Depuração sem fio...");
        String text = port > 0 ? "Porta " + port + " pronta. Digite os 6 dígitos." : "Abra 'Parear com código de pareamento' nas Opções.";

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentTitle(title)
            .setContentText(text)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .addAction(action);

        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        nm.notify(1001, builder.build());
    }

    private void showResultNotification(String title, String text) {
        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentTitle(title)
            .setContentText(text)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true);

        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        nm.notify(1001, builder.build());
    }

    static class AdbManagerImpl extends AbsAdbConnectionManager {
        private static AdbManagerImpl instance;
        private KeyPair keyPair;

        private AdbManagerImpl(Context context) throws Exception {
            setApi(Build.VERSION.SDK_INT);
            KeyPairGenerator kpg = KeyPairGenerator.getInstance("RSA");
            kpg.initialize(2048);
            keyPair = kpg.generateKeyPair();
        }

        public static synchronized AdbManagerImpl getInstance(Context context) throws Exception {
            if (instance == null) instance = new AdbManagerImpl(context);
            return instance;
        }

        @Override protected java.security.PrivateKey getPrivateKey() { return keyPair.getPrivate(); }
        @Override protected Certificate getCertificate() { return null; }
        @Override protected String getDeviceName() { return "AndroidControlPannel"; }
    }

        Intent replyIntent = new Intent(ACTION_PAIRING_REPLY).setPackage(getPackageName());
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE
            : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent replyPendingIntent = PendingIntent.getBroadcast(this, 0, replyIntent, flags);

        NotificationCompat.Action action = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_dialog_info,
            "Inserir código",
            replyPendingIntent
        ).addRemoteInput(remoteInput).build();

        String title = port > 0 ? "Depuração encontrada (Porta " + port + ")" : "Aguardando Depuração sem fio...";
        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentTitle(title)
            .setContentText("Toque em 'Inserir código' e digite os 6 dígitos")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .addAction(action);

        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        nm.notify(1001, builder.build());
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        stopMdnsDiscovery();
        try { unregisterReceiver(pairingReceiver); } catch (Exception ignored) {}
    }
}
