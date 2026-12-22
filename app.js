const i18n = {
  pt: { subtitle:"Ponte de Sistema & Kernel", tab_dash:"Telemetria", tab_apps:"Apps & ACL", tab_auto:"Automação", tab_net:"Rede", tab_env:"Ambiente", tab_console:"Console", service_status:"Estado do Serviço Local", connected:"Conectado", disconnected:"Desconectado", btn_start:"Iniciar", btn_restart:"Reiniciar", btn_stop:"Parar", btn_pair:"Parear 127.0.0.1", debug_mode:"Modo de Depuração / Privilégio:", kernel_health:"Saúde do Kernel & Watchdog", ram_usage:"Uso de Memória RAM", ipc_latency:"Resposta IPC (Binder)", acl_title:"Aplicativos e Permissões (ACL)", auto_title:"Automação e Scripts", btn_new_routine:"+ Nova Rotina", net_title:"Políticas de Rede", mobile_data:"Dados Móveis", env_visibility:"Visibilidade de Ambiente", pkg_control:"Controle de Processos" },
  en: { subtitle:"System & Kernel Bridge", tab_dash:"Telemetry", tab_apps:"Apps & ACL", tab_auto:"Automation", tab_net:"Network", tab_env:"Environment", tab_console:"Console", service_status:"Local Service Status", connected:"Connected", disconnected:"Disconnected", btn_start:"Start", btn_restart:"Restart", btn_stop:"Stop", btn_pair:"Pair 127.0.0.1", debug_mode:"Debug / Privilege Mode:", kernel_health:"Kernel & Watchdog Health", ram_usage:"RAM Usage", ipc_latency:"IPC Latency", acl_title:"Apps & Permissions (ACL)", auto_title:"System Automation", btn_new_routine:"+ New Routine", net_title:"Network Policies", mobile_data:"Mobile Data", env_visibility:"Environment Visibility", pkg_control:"Process Control" },
  es: { subtitle:"Puente de Sistema y Kernel", tab_dash:"Telemetría", tab_apps:"Apps y ACL", tab_auto:"Automatización", tab_net:"Red", tab_env:"Entorno", tab_console:"Consola", service_status:"Estado del Servicio", connected:"Conectado", disconnected:"Desconectado", btn_start:"Iniciar", btn_restart:"Reiniciar", btn_stop:"Detener", btn_pair:"Vincular 127.0.0.1", debug_mode:"Modo de Depuración:", kernel_health:"Salud del Kernel", ram_usage:"Uso de RAM", ipc_latency:"Respuesta IPC", acl_title:"Apps y Permisos (ACL)", auto_title:"Automatización", btn_new_routine:"+ Nueva Rutina", net_title:"Políticas de Red", mobile_data:"Datos Móviles", env_visibility:"Visibilidad de Entorno", pkg_control:"Control de Procesos" },
  de: { subtitle:"System- & Kernel-Brücke", tab_dash:"Telemetrie", tab_apps:"Apps & ACL", tab_auto:"Automation", tab_net:"Netzwerk", tab_env:"Umgebung", tab_console:"Konsole", service_status:"Lokaler Dienststatus", connected:"Verbunden", disconnected:"Getrennt", btn_start:"Starten", btn_restart:"Neustart", btn_stop:"Stoppen", btn_pair:"127.0.0.1 Koppeln", debug_mode:"Debug-Modus:", kernel_health:"Kernel-Status", ram_usage:"RAM-Auslastung", ipc_latency:"IPC-Antwortzeit", acl_title:"Apps & Berechtigungen", auto_title:"Systemautomatisierung", btn_new_routine:"+ Neue Routine", net_title:"Netzwerkrichtlinien", mobile_data:"Mobile Daten", env_visibility:"Umgebungssichtbarkeit", pkg_control:"Prozesssteuerung" },
  fr: { subtitle:"Pont Système & Noyau", tab_dash:"Télémétrie", tab_apps:"Apps & ACL", tab_auto:"Automatisation", tab_net:"Réseau", tab_env:"Environnement", tab_console:"Console", service_status:"État du Service", connected:"Connecté", disconnected:"Déconnecté", btn_start:"Démarrer", btn_restart:"Redémarrer", btn_stop:"Arrêter", btn_pair:"Appairer 127.0.0.1", debug_mode:"Mode Débogage :", kernel_health:"Santé du Noyau", ram_usage:"Utilisation RAM", ipc_latency:"Réponse IPC", acl_title:"Apps et Permissions", auto_title:"Automatisation", btn_new_routine:"+ Nouvelle Routine", net_title:"Politiques Réseau", mobile_data:"Données Mobiles", env_visibility:"Visibilité Environnement", pkg_control:"Contrôle Processus" },
  pl: { subtitle:"Most Systemu i Jądra", tab_dash:"Telemetria", tab_apps:"Aplikacje i ACL", tab_auto:"Automatyzacja", tab_net:"Sieć", tab_env:"Środowisko", tab_console:"Konsola", service_status:"Status Usługi", connected:"Połączono", disconnected:"Rozłączono", btn_start:"Start", btn_restart:"Restartuj", btn_stop:"Zatrzymaj", btn_pair:"Paruj 127.0.0.1", debug_mode:"Tryb Debugowania:", kernel_health:"Stan Jądra", ram_usage:"Zużycie RAM", ipc_latency:"Czas IPC", acl_title:"Aplikacje i Uprawnienia", auto_title:"Automatyzacja", btn_new_routine:"+ Nowa Rutyna", net_title:"Polityki Sieciowe", mobile_data:"Dane Mobilne", env_visibility:"Widoczność Środowiska", pkg_control:"Kontrola Procesów" },
  zh: { subtitle:"系统与内核桥接", tab_dash:"遥测监控", tab_apps:"应用与权限", tab_auto:"自动化", tab_net:"网络策略", tab_env:"开发环境", tab_console:"控制台", service_status:"本地服务状态", connected:"已连接", disconnected:"已断开", btn_start:"启动", btn_restart:"重启", btn_stop:"停止", btn_pair:"配对 127.0.0.1", debug_mode:"调试模式：", kernel_health:"内核与看门狗", ram_usage:"RAM 使用率", ipc_latency:"IPC 响应", acl_title:"应用与权限 (ACL)", auto_title:"系统自动化", btn_new_routine:"+ 新建任务", net_title:"网络访问控制", mobile_data:"移动数据", env_visibility:"环境状态伪装", pkg_control:"进程控制" },
  ar: { subtitle:"جسر النظام والنواة", tab_dash:"القياس", tab_apps:"التطبيقات", tab_auto:"الأتمتة", tab_net:"الشبكة", tab_env:"البيئة", tab_console:"التحكم", service_status:"حالة الخدمة", connected:"متصل", disconnected:"غير متصل", btn_start:"تشغيل", btn_restart:"إعادة", btn_stop:"إيقاف", btn_pair:"إقران 127.0.0.1", debug_mode:"وضع التصحيح:", kernel_health:"صحة النواة", ram_usage:"استهلاك RAM", ipc_latency:"استجابة IPC", acl_title:"التطبيقات والصلاحيات", auto_title:"الأتمتة", btn_new_routine:"+ روتين جديد", net_title:"سياسات الشبكة", mobile_data:"بيانات الجوال", env_visibility:"إخفاء البيئة", pkg_control:"التحكم بالعمليات" }
};

const appsData = [
  { name: "Termux", pkg: "com.termux", uid: 10214, wifi: true, data: true, state: "Running" },
  { name: "Brevent", pkg: "me.piebridge.brevent", uid: 10219, wifi: true, data: false, state: "Running" },
  { name: "Ice Box", pkg: "com.catchingnow.icebox", uid: 10225, wifi: false, data: false, state: "Suspended" },
  { name: "App Ops", pkg: "rikka.appops", uid: 10231, wifi: true, data: false, state: "Running" },
  { name: "Swift Backup", pkg: "org.swiftapps.swiftbackup", uid: 10240, wifi: true, data: true, state: "Running" },
  { name: "Hail", pkg: "com.aistra.hail", uid: 10248, wifi: false, data: false, state: "Running" }
];

const routines = [
  { name: "Otimização de Bateria em Segundo Plano", trigger: "Ao iniciar serviço", active: true, cmd: "cmd appops set --all RUN_IN_BACKGROUND ignore" },
  { name: "Limpeza de Cache Temporário", trigger: "Manual", active: true, cmd: "pm trim-caches 1024M" },
  { name: "Travar Taxa de Atualização 120Hz", trigger: "Ao conectar Wi-Fi", active: false, cmd: "settings put system peak_refresh_rate 120.0" }
];

let serviceOnline = true, currentLang = 'pt', logFilter = 'ALL';
const logs = [];

function changeLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][k]) el.textContent = i18n[lang][k];
  });
  setServiceState(serviceOnline);
}

function switchTab(id, btn) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

function setAccent(color, dot) {
  document.body.setAttribute('data-accent', color);
  document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
  dot.classList.add('active');
}

function setServiceState(online) {
  serviceOnline = online;
  const badge = document.getElementById('statusBadge');
  badge.textContent = online ? i18n[currentLang].connected : i18n[currentLang].disconnected;
  badge.className = online ? 'badge' : 'badge offline';
  logSys('SYSTEM', online ? 'Daemon active (UID 1000/2000)' : 'Daemon stopped');
}

function restartService() { setServiceState(false); setTimeout(() => setServiceState(true), 400); }

function selectMode(mode, el) {
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('activeModeLabel').textContent = `Bridge: ${mode} (127.0.0.1)`;
  logSys('SYSTEM', `Privilege bridge switched to [${mode}]`);
}

function openPairModal() { document.getElementById('pairOverlay').classList.add('open'); }
function openScriptModal() { document.getElementById('scriptOverlay').classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function submitPair() {
  const port = document.getElementById('pairPort').value, code = document.getElementById('pairCode').value;
  if (code.length !== 6) return;
  closeModal('pairOverlay'); setServiceState(true);
  logSys('INFO', `adb pair 127.0.0.1:${port} -> Paired (code ${code})`);
}

function renderApps() {
  const q = document.getElementById('appSearch').value.toLowerCase();
  document.getElementById('appsList').innerHTML = appsData
    .filter(a => a.name.toLowerCase().includes(q) || a.pkg.includes(q))
    .map(a => `<div class="item-row" style="cursor:pointer" onclick="openAcl('${a.name}','${a.pkg}')"><div><strong>${a.name}</strong><div style="font-size:0.76rem;color:var(--text-muted);font-family:monospace;">${a.pkg} • UID ${a.uid}</div></div><span class="badge">ACL</span></div>`).join('');
}

function openAcl(name, pkg) {
  document.getElementById('drawerAppName').textContent = name;
  document.getElementById('drawerPkg').textContent = pkg;
  document.getElementById('aclDrawer').classList.add('open');
}

function renderRoutines() {document.getElementById('routinesList').innerHTML = routines.map(r => <div class="item-row"><div><strong>${r.name}</strong><div style="font-size:0.75rem;color:var(--text-muted)">${r.trigger} | <code>${r.cmd}</code></div></div><div style="display:flex;align-items:center;gap:8px;"><button class="btn" onclick="logSys('SYSTEM','sh -c ${r.cmd} -> exit 0')">Testar</button><label class="switch"><input type="checkbox" ${r.active?'checked':''}><span class="slider"></span></label></div></div>).join('');
}
function addRoutine() {
const name = document.getElementById('routineName').value, trigger = document.getElementById('routineTrigger').value, cmd = document.getElementById('routineCmd').value;
if (!name || !cmd) return;
routines.unshift({ name, trigger, active: true, cmd });
renderRoutines(); closeModal('scriptOverlay');
}
function renderNetwork() {
const filter = document.getElementById('netFilter').value;
document.getElementById('netTable').innerHTML = appsData
.filter(a => filter === 'all' || !a.wifi || !a.data)
.map((a, i) => <tr><td><strong>${a.name}</strong><br><span style="font-size:0.74rem;color:var(--text-muted)">${a.pkg}</span></td><td>${a.uid}</td><td><label class="switch"><input type="checkbox" ${a.wifi?'checked':''} onchange="appsData[${i}].wifi=this.checked"><span class="slider"></span></label></td><td><label class="switch"><input type="checkbox" ${a.data?'checked':''} onchange="appsData[${i}].data=this.checked"><span class="slider"></span></label></td></tr>).join('');
}
function renderPkgControl() {
document.getElementById('pkgControlList').innerHTML = appsData.map((a, i) => <div class="item-row"><div><strong>${a.name}</strong> <span class="badge ${a.state==='Suspended'?'offline':''}">${a.state}</span></div><div style="display:flex;gap:6px;"><button class="btn" onclick="togglePkg(${i})">${a.state==='Running'?'Suspender':'Reativar'}</button><button class="btn btn-danger" onclick="logSys('WARN','am force-stop ${a.pkg}')">Kill</button></div></div>).join('');
}
function togglePkg(i) {
appsData[i].state = appsData[i].state === 'Running' ? 'Suspended' : 'Running';
logSys('SYSTEM', pm ${appsData[i].state==='Suspended'?'suspend':'unsuspend'} ${appsData[i].pkg});
renderPkgControl();
}
function logSys(level, msg) {
const ts = new Date().toTimeString().split(' ')[0];
logs.push({ ts, level, msg });
if (logs.length > 80) logs.shift();
renderConsole();
}
function setLogFilter(f) { logFilter = f; renderConsole(); }
function renderConsole() {
const box = document.getElementById('consoleBox');
box.innerHTML = logs.filter(l => logFilter === 'ALL' || l.level === logFilter).map(l => <div class="log-${l.level}">[${l.ts}] [${l.level}] ${l.msg}</div>).join('');
box.scrollTop = box.scrollHeight;
}
function runCmd() {
const input = document.getElementById('cmdInput'), cmd = input.value.trim();
if (!cmd) return;
logSys('INFO', $ ${cmd});
if (cmd === 'help') logSys('SYSTEM', 'Commands: help, status, list packages, watchdog, dmesg, clear');
else if (cmd === 'status') logSys('SYSTEM', Service: ${serviceOnline?'ONLINE':'OFFLINE'} | Samsung UID 1000 Ready);
else if (cmd === 'list packages') appsData.forEach(a => logSys('INFO', package:${a.pkg} (uid:${a.uid})));
else if (cmd === 'watchdog') logSys('SYSTEM', 'kernel: watchdog: soft lockup check passed (0ms)');
else if (cmd === 'dmesg') logSys('SYSTEM', 'kmsg: Linux version 6.1.75-android14');
else if (cmd === 'clear') { logs.length = 0; renderConsole(); }
else logSys('ERROR', sh: ${cmd}: command not found);
input.value = '';
}
const kMsgs = [
["SYSTEM", "kernel: [watchdog] pet_watchdog: CPU0-7 healthy, no hung tasks"],
["INFO", "Binder:1000_4: transaction complete in 1.1ms (uid=1000)"],
["WARN", "kernel: thermal_sys: skin_temp=37.4C, throttling=0"],
["SYSTEM", "init: Service 'android.hardware.health' status=running"]
];
setInterval(() => {
if (!serviceOnline) return;
const ram = (3.4 + Math.random() * 1.2).toFixed(1), ipc = (0.9 + Math.random() * 1.4).toFixed(1);
document.getElementById('ramVal').textContent = ${ram} / 8.0 GB;
document.getElementById('ramBar').style.width = ${(ram / 8) * 100}%;
document.getElementById('ipcVal').textContent = ${ipc} ms;
document.getElementById('ipcBar').style.width = ${Math.min(100, ipc * 20)}%;
document.getElementById('opsVal').textContent = Math.floor(1200 + Math.random() * 650).toLocaleString();
const p = kMsgs[Math.floor(Math.random() * kMsgs.length)];
logSys(p[0], p[1]);
}, 2800);
renderApps(); renderRoutines(); renderNetwork(); renderPkgControl();
logSys('SYSTEM', 'Booting AndroidControlPannel Kernel Telemetry Bridge...');
