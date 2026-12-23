package com.dev.androidcontrolpannel

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.net.nsd.NsdManager
import android.net.nsd.NsdServiceInfo
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.webkit.JavascriptInterface
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.RemoteInput
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {

    private var nsdManager: NsdManager? = null
    private var discoveryListener: NsdManager.DiscoveryListener? = null
    private var detectedPairingPort: Int = 0
    private val CHANNEL_ID = "adb_pairing_channel"
    private val KEY_PAIRING_CODE = "key_pairing_code"
    private val ACTION_PAIRING_REPLY = "com.dev.androidcontrolpannel.PAIRING_REPLY"

    external fun execNativeShell(command: String): String

    companion object {
        init {
            System.loadLibrary("androidcontrolpannel")
        }
    }

    private val pairingReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val remoteInput = RemoteInput.getResultsFromIntent(intent)
            val code = remoteInput?.getCharSequence(KEY_PAIRING_CODE)?.toString() ?: return
            stopMdnsDiscovery()
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            nm.cancel(1001)

            val port = if (detectedPairingPort > 0) detectedPairingPort else 37000
            bridge.webView.post {
                bridge.webView.evaluateJavascript("onNativePairedSuccess($port, '$code')", null)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        createNotificationChannel()

        val filter = IntentFilter(ACTION_PAIRING_REPLY)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(pairingReceiver, filter, RECEIVER_NOT_EXPORTED)
        } else {
            registerReceiver(pairingReceiver, filter)
        }

        bridge.webView.addJavascriptInterface(AndroidNativeBridge(), "AndroidBridge")
    }

    inner class AndroidNativeBridge {
        @JavascriptInterface
        fun isPackageInstalled(packageName: String): Boolean {
            return try {
                packageManager.getPackageInfo(packageName, 0)
                true
            } catch (e: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun runShell(cmd: String): String {
            return execNativeShell(cmd)
        }

        @JavascriptInterface
        fun startWirelessPairing() {
            runOnUiThread {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                    checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    ActivityCompat.requestPermissions(this@MainActivity, arrayOf(Manifest.permission.POST_NOTIFICATIONS), 101)
                }
                startMdnsDiscovery()
                val intent = Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                startActivity(intent)
            }
        }
    }

    private fun startMdnsDiscovery() {
        nsdManager = getSystemService(Context.NSD_SERVICE) as NsdManager
        discoveryListener = object : NsdManager.DiscoveryListener {
            override fun onDiscoveryStarted(regType: String) {}
            override fun onServiceFound(service: NsdServiceInfo) {
                if (service.serviceType.contains("_adb-tls-pairing")) {
                    nsdManager?.resolveService(service, object : NsdManager.ResolveListener {
                        override fun onResolveFailed(serviceInfo: NsdServiceInfo, errorCode: Int) {}
                        override fun onServiceResolved(serviceInfo: NsdServiceInfo) {
                            detectedPairingPort = serviceInfo.port
                            showPairingNotification(detectedPairingPort)
                        }
                    })
                }
            }
            override fun onServiceLost(service: NsdServiceInfo) {}
            override fun onDiscoveryStopped(serviceType: String) {}
            override fun onStartDiscoveryFailed(serviceType: String, errorCode: Int) {}
            override fun onStopDiscoveryFailed(serviceType: String, errorCode: Int) {}
        }
        try {
            nsdManager?.discoverServices("_adb-tls-pairing._tcp", NsdManager.PROTOCOL_DNS_SD, discoveryListener)
        } catch (_: Exception) {}
        showPairingNotification(0)
    }

    private fun stopMdnsDiscovery() {
        try {
            discoveryListener?.let { nsdManager?.stopServiceDiscovery(it) }
        } catch (_: Exception) {}
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(CHANNEL_ID, "Pareamento ADB", NotificationManager.IMPORTANCE_HIGH)
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            nm.createNotificationChannel(channel)
        }
    }

    private fun showPairingNotification(port: Int) {
        val remoteInput = RemoteInput.Builder(KEY_PAIRING_CODE)
            .setLabel("Digite o código de 6 dígitos")
            .build()

        val replyIntent = Intent(ACTION_PAIRING_REPLY).setPackage(packageName)
        val flags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE
        } else {
            PendingIntent.FLAG_UPDATE_CURRENT
        }
        val replyPendingIntent = PendingIntent.getBroadcast(this, 0, replyIntent, flags)

        val action = NotificationCompat.Action.Builder(
            android.R.drawable.ic_dialog_info,
            "Inserir código",
            replyPendingIntent
        ).addRemoteInput(remoteInput).build()

        val title = if (port > 0) "Depuração encontrada (Porta $port)" else "Aguardando Depuração sem fio..."
        val notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentTitle(title)
            .setContentText("Toque em 'Inserir código' e digite os 6 dígitos")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .addAction(action)
            .build()

        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(1001, notification)
    }

    override fun onDestroy() {
        super.onDestroy()
        stopMdnsDiscovery()
        try { unregisterReceiver(pairingReceiver) } catch (_: Exception) {}
    }
}
