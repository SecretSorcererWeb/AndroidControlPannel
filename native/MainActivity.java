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
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import androidx.core.app.RemoteInput;
import com.getcapacitor.BridgeActivity;
import io.github.muntashirakon.adb.AbsAdbConnectionManager;
import org.bouncycastle.asn1.x500.X500Name;
import org.bouncycastle.cert.X509v3CertificateBuilder;
import org.bouncycastle.cert.jcajce.JcaX509CertificateConverter;
import org.bouncycastle.cert.jcajce.JcaX509v3CertificateBuilder;
import org.bouncycastle.operator.ContentSigner;
import org.bouncycastle.operator.jcajce.JcaContentSignerBuilder;
import java.math.BigInteger;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.PrivateKey;
import java.security.cert.Certificate;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.Executors;

public class MainActivity extends BridgeActivity {

    private NsdManager nsdManager;
    private NsdManager.DiscoveryListener discoveryListener;
    private WifiManager.MulticastLock multicastLock;
    private int detectedPairingPort = 0;
    private boolean pendingOpenDevOptions = false;

    private static final String CHANNEL_ID = "adb_pairing_channel";
    private static final String KEY_PAIRING_CODE = "key_pairing_code";
    private static final String ACTION_PAIRING_REPLY = "com.dev.androidcontrolpannel.PAIRING_REPLY";

    public native String execNativeShell(String command);

    static {
        System.loadLibrary("androidcontrolpannel");
    }

    private String tr(String key) {
        String lang = Locale.getDefault().getLanguage();
        if (lang.equals("pt")) {
            switch (key) {
                case "ch_name": return "Pareamento ADB";
                case "input_lbl": return "Digite o código de 6 dígitos";
                case "btn_insert": return "Inserir código";
                case "found": return "Depuração encontrada (Porta " + detectedPairingPort + ")";
                case "waiting": return "Aguardando Depuração sem fio...";
                case "sub_ready": return "Toque em 'Inserir código' e digite os 6 dígitos";
                case "sub_wait": return "Ative 'Depuração sem fio' e toque em 'Parear com código'";
                case "invalid": return "Código de depuração Wi-Fi inválido ou inexistente";
                case "paired_ok": return "Dispositivo pareado com sucesso";
                case "paired_sub": return "Depuração Wi-Fi ativa na porta " + detectedPairingPort;
            }
        } else if (lang.equals("es")) {
            switch (key) {
                case "ch_name": return "Vinculación ADB";
                case "input_lbl": return "Ingrese el código de 6 dígitos";
                case "btn_insert": return "Ingresar código";
                case "found": return "Depuración encontrada (Puerto " + detectedPairingPort + ")";
                case "waiting": return "Esperando depuración inalámbrica...";
                case "sub_ready": return "Toque 'Ingresar código' e introduzca los 6 dígitos";
                case "sub_wait": return "Abra 'Vincular con código de vinculación'";
                case "invalid": return "Código de depuración Wi-Fi inválido o inexistente";
                case "paired_ok": return "Dispositivo vinculado con éxito";
                case "paired_sub": return "Depuración Wi-Fi activa en puerto " + detectedPairingPort;
            }
        } else if (lang.equals("de")) {
            switch (key) {
                case "ch_name": return "ADB-Kopplung";
                case "input_lbl": return "6-stelligen Code eingeben";
                case "btn_insert": return "Code eingeben";
                case "found": return "Debugging gefunden (Port " + detectedPairingPort + ")";
                case "waiting": return "Warte auf WLAN-Debugging...";
                case "sub_ready": return "Tippen Sie auf 'Code eingeben'";
                case "sub_wait": return "Öffnen Sie 'Gerät mit Kopplungscode koppeln'";
                case "invalid": return "Ungültiger oder nicht vorhandener WLAN-Debugging-Code";
                case "paired_ok": return "Gerät erfolgreich gekoppelt";
                case "paired_sub": return "WLAN-Debugging aktiv auf Port " + detectedPairingPort;
            }
        } else if (lang.equals("fr")) {
            switch (key) {
                case "ch_name": return "Appairage ADB";
                case "input_lbl": return "Entrez le code à 6 chiffres";
                case "btn_insert": return "Saisir le code";
                case "found": return "Débogage trouvé (Port " + detectedPairingPort + ")";
                case "waiting": return "En attente du débogage sans fil...";
                case "sub_ready": return "Appuyez sur 'Saisir le code'";
                case "sub_wait": return "Ouvrez 'Associer avec un code d'association'";
                case "invalid": return "Code de débogage Wi-Fi invalide ou inexistant";
                case "paired_ok": return "Appareil appairé avec succès";
                case "paired_sub": return "Débogage Wi-Fi actif sur le port " + detectedPairingPort;
            }
        } else if (lang.equals("pl")) {
            switch (key) {
                case "ch_name": return "Parowanie ADB";
                case "input_lbl": return "Wpisz 6-cyfrowy kod";
                case "btn_insert": return "Wpisz kod";
                case "found": return "Znaleziono debugowanie (Port " + detectedPairingPort + ")";
                case "waiting": return "Oczekiwanie na debugowanie Wi-Fi...";
                case "sub_ready": return "Dotknij 'Wpisz kod' i podaj 6 cyfr";
                case "sub_wait": return "Otwórz 'Paruj urządzenie za pomocą kodu'";
                case "invalid": return "Nieprawidłowy lub nieistniejący kod debugowania Wi-Fi";
                case "paired_ok": return "Urządzenie sparowane pomyślnie";
                case "paired_sub": return "Debugowanie Wi-Fi aktywne na porcie " + detectedPairingPort;
            }
        } else if (lang.equals("zh")) {
            switch (key) {
                case "ch_name": return "ADB 配对";
                case "input_lbl": return "输入6位配对码";
                case "btn_insert": return "输入配对码";
                case "found": return "发现无线调试 (端口 " + detectedPairingPort + ")";
                case "waiting": return "正在等待无线调试...";
                case "sub_ready": return "点击“输入配对码”并输入6位数字";
                case "sub_wait": return "请在开发者选项中打开“使用配对码配对设备”";
                case "invalid": return "Wi-Fi 调试配对码无效或不存在";
                case "paired_ok": return "设备配对成功";
                case "paired_sub": return "Wi-Fi 调试已在端口 " + detectedPairingPort + " 激活";
            }
        } else if (lang.equals("ar")) {
            switch (key) {
                case "ch_name": return "إقران ADB";
                case "input_lbl": return "أدخل الرمز المكون من 6 أرقام";
                case "btn_insert": return "إدخال الرمز";
                case "found": return "تم العثور على التصحيح (منفذ " + detectedPairingPort + ")";
                case "waiting": return "في انتظار تصحيح الأخطاء اللاسلكي...";
                case "sub_ready": return "انقر على 'إدخال الرمز' واكتب الأرقام الستة";
                case "sub_wait": return "افتح 'إقران الجهاز باستخدام رمز الإقران'";
                case "invalid": return "رمز تصحيح أخطاء Wi-Fi غير صالح أو غير موجود";
                case "paired_ok": return "تم إقران الجهاز بنجاح";
                case "paired_sub": return "تصحيح Wi-Fi نشط على المنفذ " + detectedPairingPort;
            }
        }
        switch (key) {
            case "ch_name": return "ADB Pairing";
            case "input_lbl": return "Enter 6-digit pairing code";
            case "btn_insert": return "Enter code";
            case "found": return "Debugging found (Port " + detectedPairingPort + ")";
            case "waiting": return "Waiting for Wireless Debugging...";
            case "sub_ready": return "Tap 'Enter code' and type the 6 digits";
            case "sub_wait": return "Open 'Pair device with pairing code' in Dev Options";
            case "invalid": return "Invalid or non-existent Wi-Fi debugging code";
            case "paired_ok": return "Device paired successfully";
            case "paired_sub": return "Wi-Fi debugging active on port " + detectedPairingPort;
            default: return "";
        }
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
                showPairingNotification(detectedPairingPort, tr("invalid"));
                return;
            }

            int port = detectedPairingPort;
            String host = detectedPairingHost;
            Executors.newSingleThreadExecutor().execute(() -> {
                try {
                    AdbManagerImpl manager = AdbManagerImpl.getInstance(getApplicationContext());
                    boolean ok = manager.pair(host, port, code);
                    if (ok) {
                        stopMdnsDiscovery();
                        showResultNotification(tr("paired_ok"), tr("paired_sub"));
                        if (getBridge() != null && getBridge().getWebView() != null) {
                            getBridge().getWebView().post(() ->
                                getBridge().getWebView().evaluateJavascript("onNativePairedSuccess(" + port + ", '" + code + "')", null)
                            );
                        }
                    } else {
                        showPairingNotification(port, tr("invalid"));
                    }
             } catch (Exception e) {
                 String err = e.getClass().getSimpleName() + ": " + (e.getMessage() != null ? e.getMessage() : "sem detalhes");
                 showPairingNotification(port, tr("invalid") + " [" + host + ":" + port + " -> " + err + "]");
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
        public String getSystemLanguage() {
            return android.content.res.Resources.getSystem().getConfiguration().getLocales().get(0).getLanguage();
        }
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
        try {
            WifiManager wifi = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wifi != null && multicastLock == null) {
                multicastLock = wifi.createMulticastLock("adb_mdns_lock");
                multicastLock.setReferenceCounted(true);
                multicastLock.acquire();
            }
        } catch (Exception ignored) {}

        nsdManager = (NsdManager) getSystemService(Context.NSD_SERVICE);
        discoveryListener = new NsdManager.DiscoveryListener() {
            @Override public void onDiscoveryStarted(String regType) {}
            @Override public void onServiceFound(NsdServiceInfo service) {
                if (service.getServiceType().contains("_adb-tls-pairing")) {
                    nsdManager.resolveService(service, new NsdManager.ResolveListener() {
                        @Override public void onResolveFailed(NsdServiceInfo serviceInfo, int errorCode) {}
                        @Override public void onServiceResolved(NsdServiceInfo serviceInfo) {
                            detectedPairingPort = serviceInfo.getPort();
                            if (serviceInfo.getHost() != null && serviceInfo.getHost().getHostAddress() != null) {
                                String ip = serviceInfo.getHost().getHostAddress();
                                detectedPairingHost = ip.contains(":") ? "127.0.0.1" : ip;
                            }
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
            if (multicastLock != null && multicastLock.isHeld()) multicastLock.release();
        } catch (Exception ignored) {}
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, tr("ch_name"), NotificationManager.IMPORTANCE_HIGH);
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            nm.createNotificationChannel(channel);
        }
    }

    private void showPairingNotification(int port, String customStatus) {
        RemoteInput remoteInput = new RemoteInput.Builder(KEY_PAIRING_CODE)
            .setLabel(tr("input_lbl"))
            .build();

        Intent replyIntent = new Intent(ACTION_PAIRING_REPLY).setPackage(getPackageName());
        int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE
            : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent replyPendingIntent = PendingIntent.getBroadcast(this, 0, replyIntent, flags);

        NotificationCompat.Action action = new NotificationCompat.Action.Builder(
            android.R.drawable.ic_dialog_info,
            tr("btn_insert"),
            replyPendingIntent
        ).addRemoteInput(remoteInput).build();

        String title = customStatus != null ? customStatus : (port > 0 ? tr("found") : tr("waiting"));
        String text = port > 0 ? tr("sub_ready") : tr("sub_wait");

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
        private final KeyPair keyPair;
        private final Certificate certificate;

        private AdbManagerImpl(Context context) throws Exception {
            setApi(Build.VERSION.SDK_INT);
            KeyPairGenerator kpg = KeyPairGenerator.getInstance("RSA");
            kpg.initialize(2048);
            keyPair = kpg.generateKeyPair();

            X500Name subject = new X500Name("CN=AndroidControlPannel");
            Date notBefore = new Date(System.currentTimeMillis() - 86400000L);
            Date notAfter = new Date(System.currentTimeMillis() + 315360000000L);
            X509v3CertificateBuilder certBuilder = new JcaX509v3CertificateBuilder(
                subject, BigInteger.ONE, notBefore, notAfter, subject, keyPair.getPublic()
            );
            ContentSigner signer = new JcaContentSignerBuilder("SHA256withRSA").build(keyPair.getPrivate());
            certificate = new JcaX509CertificateConverter().getCertificate(certBuilder.build(signer));
        }

        public static synchronized AdbManagerImpl getInstance(Context context) throws Exception {
            if (instance == null) instance = new AdbManagerImpl(context);
            return instance;
        }

        @Override protected PrivateKey getPrivateKey() { return keyPair.getPrivate(); }
        @Override protected Certificate getCertificate() { return certificate; }
        @Override protected String getDeviceName() { return "AndroidControlPannel"; }
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        stopMdnsDiscovery();
        try { unregisterReceiver(pairingReceiver); } catch (Exception ignored) {}
    }
}
