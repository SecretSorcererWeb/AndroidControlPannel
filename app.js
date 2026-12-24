const i18n = {
  pt: { dash:"Telemetria e Conexão", apps:"Apps", auto:"Automação", net:"Rede", console:"Console", nav_dash:"Painel", nav_apps:"Apps", nav_auto:"Rotinas", nav_net:"Rede", nav_console:"Console", conn:"Conectado", disc:"Desconectado", unpaired:"Não pareado", paired:"Pareado", start:"Iniciar", restart:"Reiniciar", stop:"Parar", pair:"Parear dispositivo", monitor:"Monitoramento contínuo", active:"Ativo", last30:"Últimos 30 segundos", uptime:"Tempo ativo", ram:"Uso de memória RAM", ipc:"Tempo de resposta IPC", ops:"Operações por segundo", new_routine:"Criar nova rotina" },
  en: { dash:"Telemetry & Connection", apps:"Apps", auto:"Automation", net:"Network", console:"Console", nav_dash:"Panel", nav_apps:"Apps", nav_auto:"Routines", nav_net:"Network", nav_console:"Console", conn:"Connected", disc:"Disconnected", unpaired:"Unpaired", paired:"Paired", start:"Start", restart:"Restart", stop:"Stop", pair:"Pair device", monitor:"Continuous monitoring", active:"Active", last30:"Last 30 seconds", uptime:"Uptime", ram:"RAM memory usage", ipc:"IPC response time", ops:"Operations per second", new_routine:"Create new routine" },
  es: { dash:"Telemetría y Conexión", apps:"Apps", auto:"Automatización", net:"Red", console:"Consola", nav_dash:"Panel", nav_apps:"Apps", nav_auto:"Rutinas", nav_net:"Red", nav_console:"Consola", conn:"Conectado", disc:"Desconectado", unpaired:"No vinculado", paired:"Vinculado", start:"Iniciar", restart:"Reiniciar", stop:"Detener", pair:"Vincular dispositivo", monitor:"Monitoreo continuo", active:"Activo", last30:"Últimos 30 segundos", uptime:"Tiempo activo", ram:"Uso de memoria RAM", ipc:"Respuesta IPC", ops:"Operaciones por segundo", new_routine:"Crear nueva rutina" },
  de: { dash:"Telemetrie & Verbindung", apps:"Apps", auto:"Automation", net:"Netzwerk", console:"Konsole", nav_dash:"Panel", nav_apps:"Apps", nav_auto:"Routinen", nav_net:"Netzwerk", nav_console:"Konsole", conn:"Verbunden", disc:"Getrennt", unpaired:"Nicht gekoppelt", paired:"Gekoppelt", start:"Starten", restart:"Neustart", stop:"Stoppen", pair:"Gerät koppeln", monitor:"Dauerüberwachung", active:"Aktiv", last30:"Letzte 30 Sekunden", uptime:"Betriebszeit", ram:"RAM-Auslastung", ipc:"IPC-Antwortzeit", ops:"Operationen pro Sekunde", new_routine:"Neue Routine erstellen" },
  fr: { dash:"Télémétrie et Connexion", apps:"Apps", auto:"Automatisation", net:"Réseau", console:"Console", nav_dash:"Panneau", nav_apps:"Apps", nav_auto:"Routines", nav_net:"Réseau", nav_console:"Console", conn:"Connecté", disc:"Déconnecté", unpaired:"Non appairé", paired:"Appairé", start:"Démarrer", restart:"Redémarrer", stop:"Arrêter", pair:"Appairer l'appareil", monitor:"Surveillance continue", active:"Actif", last30:"30 dernières secondes", uptime:"Temps actif", ram:"Utilisation RAM", ipc:"Temps réponse IPC", ops:"Opérations par seconde", new_routine:"Créer une routine" },
  pl: { dash:"Telemetria i Połączenie", apps:"Aplikacje", auto:"Automatyzacja", net:"Sieć", console:"Konsola", nav_dash:"Panel", nav_apps:"Aplikacje", nav_auto:"Rutyny", nav_net:"Sieć", nav_console:"Konsola", conn:"Połączono", disc:"Rozłączono", unpaired:"Nie sparowano", paired:"Sparowano", start:"Start", restart:"Restartuj", stop:"Zatrzymaj", pair:"Sparuj urządzenie", monitor:"Ciągłe monitorowanie", active:"Aktywny", last30:"Ostatnie 30 sekund", uptime:"Czas pracy", ram:"Zużycie pamięci RAM", ipc:"Czas odpowiedzi IPC", ops:"Operacje na sekundę", new_routine:"Utwórz nową rutynę" },
  zh: { dash:"遥测与连接", apps:"应用", auto:"自动化", net:"网络", console:"控制台", nav_dash:"面板", nav_apps:"应用", nav_auto:"任务", nav_net:"网络", nav_console:"控制台", conn:"已连接", disc:"已断开", unpaired:"未配对", paired:"已配对", start:"启动", restart:"重启", stop:"停止", pair:"配对设备", monitor:"持续监控", active:"运行中", last30:"最近30秒", uptime:"运行时间", ram:"RAM 内存使用", ipc:"IPC 响应时间", ops:"每秒操作数", new_routine:"创建新任务" },
  ar: { dash:"القياس والاتصال", apps:"التطبيقات", auto:"الأتمتة", net:"الشبكة", console:"التحكم", nav_dash:"لوحة", nav_apps:"تطبيقات", nav_auto:"روتين", nav_net:"شبكة", nav_console:"تحكم", conn:"متصل", disc:"غير متصل", unpaired:"غير مقترن", paired:"مقترن", start:"تشغيل", restart:"إعادة", stop:"إيقاف", pair:"إقران الجهاز", monitor:"مراقبة مستمرة", active:"نشط", last30:"آخر 30 ثانية", uptime:"وقت التشغيل", ram:"استهلاك RAM", ipc:"استجابة IPC", ops:"العمليات في الثانية", new_routine:"إنشاء روتين جديد" }
};

const apps = [
  { init:"T", name:"Termux", pkg:"com.termux", cat:"Ferramentas", perms:[1,1,1,0], wifi:true, data:true },
  { init:"B", name:"Brevent", pkg:"me.piebridge.brevent", cat:"Sistema", perms:[1,1,0,0], wifi:true, data:false },
  { init:"IB", name:"Ice Box", pkg:"com.catchingnow.icebox", cat:"Sistema", perms:[1,1,0,0], wifi:false, data:false },
  { init:"AO", name:"App Ops", pkg:"rikka.appops", cat:"Sistema", perms:[1,0,0,0], wifi:true, data:false },
  { init:"SB", name:"Swift Backup", pkg:"org.swiftapps.swiftbackup", cat:"Backup", perms:[1,0,0,1], wifi:true, data:true },
  { init:"H", name:"Hail", pkg:"com.aistra.hail", cat:"Sistema", perms:[1,1,0,0], wifi:false, data:false },
  { init:"T", name:"Tasker", pkg:"net.dinglisch.android.taskerm", cat:"Automação", perms:[1,1,1,0], wifi:true, data:true },
  { init:"SM", name:"SD Maid SE", pkg:"eu.darken.sdmse", cat:"Ferramentas", perms:[1,1,0,1], wifi:true, data:false }
];

const routines = [
  { title:"Otimização de Bateria em Segundo Plano", desc:"Limita despertares em segundo plano.", trig:"Ao iniciar serviço", on:true, cmd:"cmd appops set --all RUN_IN_BACKGROUND ignore" },
  { title:"Limpeza de Cache Temporário", desc:"Remove arquivos temporários dos apps.", trig:"Manual", on:false, cmd:"pm trim-caches 1024M" },
  { title:"Ajuste de Taxa de Atualização", desc:"Alterna entre 60 Hz e 120 Hz.", trig:"Ao conectar Wi-Fi", on:true, cmd:"settings put system peak_refresh_rate 120.0" },
  { title:"Perfil de Desempenho", desc:"Prioriza CPU e GPU no primeiro plano.", trig:"Manual", on:false, cmd:"echo performance > /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor" }
];

let online = true, paired = false, lang = 'pt', activeTab = 'dash', secs = 27;
let netStFilter = 'all', netCatFilter = 'all', debugMode = 'Wi-Fi ADB (5555)';
const ramHist = Array.from({length: 12}, () => Math.floor(610 + Math.random() * 60));
const ipcHist = Array.from({length: 12}, () => +(7.0 + Math.random() * 4).toFixed(1));
const opsHist = Array.from({length: 12}, () => Math.floor(1500 + Math.random() * 350));
const termLogs = [];

function goTab(id, el) {
  activeTab = id;
  document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('pane-' + id).classList.add('active');
  el.classList.add('active');
  document.getElementById('pageTitle').textContent = i18n[lang][id];
  if (id === 'dash') drawAllCharts();
}

function setLang(l) {
  lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (i18n[l][k]) el.textContent = i18n[l][k];
  });
  document.getElementById('pageTitle').textContent = i18n[l][activeTab];
  updateStatusUI();
}

function setService(state) {
  online = state;
  addLog('SYS', state ? `Serviço iniciado via ${debugMode}` : 'Serviço interrompido');
  updateStatusUI();
}
function restartService() { setService(false); setTimeout(() => setService(true), 400); }

function updateStatusUI() {
  const t = i18n[lang];
  document.getElementById('heroText').textContent = `${online ? t.conn : t.disc} — Porta 5555`;
  document.getElementById('statusDot').className = online ? 'dot' : 'dot off';
  document.getElementById('pairBadge').textContent = paired ? t.paired : t.unpaired;
}

function drawSpark(id, data, color, fill) {
  const c = document.getElementById(id);
  if (!c) return;
  const ctx = c.getContext('2d'), w = c.width = c.offsetWidth * 2, h = c.height = c.offsetHeight * 2;
  ctx.clearRect(0, 0, w, h);
  const min = Math.min(...data) * 0.9, max = Math.max(...data) * 1.05 || 1;
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = (i / (data.length - 1)) * (w - 16) + 8;
    const y = h - ((v - min) / (max - min)) * (h - 16) - 8;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  if (fill) {
    ctx.lineTo(w - 8, h); ctx.lineTo(8, h); ctx.closePath();
    ctx.fillStyle = 'rgba(61, 220, 132, 0.14)'; ctx.fill();
  }
  const lx = w - 8, ly = h - ((data[data.length-1] - min) / (max - min)) * (h - 16) - 8;
  ctx.beginPath(); ctx.arc(lx, ly, 6, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
}

function drawAllCharts() {
  drawSpark('cRam', ramHist, '#3ddc84', false);
  drawSpark('cIpc', ipcHist, '#38bdf8', false);
  drawSpark('cOps', opsHist, '#f59e0b', false);
  drawSpark('cBigRam', ramHist, '#3ddc84', true);
}

function renderApps() {
  const q = document.getElementById('appSearch').value.toLowerCase();
  document.getElementById('appsList').innerHTML = apps
    .filter(a => a.name.toLowerCase().includes(q) || a.pkg.includes(q))
    .map((a, idx) => `<div class="app-item" onclick="openAppModal(${idx})"><div class="avatar">${a.init}</div><div class="app-info"><div class="app-name">${a.name}</div><div class="app-pkg">${a.pkg}</div><div class="app-meta">${a.cat} • ${a.perms.filter(Boolean).length} de 4 permissões</div></div><span style="color:var(--muted)">›</span></div>`).join('');
}

function openAppModal(idx) {
  const a = apps[idx], labels = ['Gerenciador de Pacotes', 'Gerenciador de Atividades', 'Automação de Tarefas', 'Acesso a Diretórios'];
  document.getElementById('mAppTitle').textContent = `${a.name} (${a.pkg})`;
  document.getElementById('mAppPerms').innerHTML = labels.map((lb, pIdx) => `<div class="card card-flex" style="margin-bottom:8px;"><span>${lb}</span><label class="sw"><input type="checkbox" ${a.perms[pIdx]?'checked':''} onchange="apps[${idx}].perms[${pIdx}]=this.checked?1:0;renderApps()"><span class="sl"></span></label></div>`).join('');
  openModal('appModal');
}

function renderRoutines() {
  document.getElementById('routinesList').innerHTML = routines.map((r, i) => `<div class="card card-flex"><div style="flex:1;padding-right:8px;"><div class="app-name" style="margin-bottom:4px;">${r.title}</div><div style="font-size:0.8rem;color:var(--muted);margin-bottom:8px;">${r.desc}</div><span class="st-badge">${r.trig}</span></div><label class="sw"><input type="checkbox" ${r.on?'checked':''} onchange="routines[${i}].on=this.checked"><span class="sl"></span></label></div>`).join('');
}

function saveRoutine() {
  const title = document.getElementById('rName').value, trig = document.getElementById('rTrig').value, cmd = document.getElementById('rCmd').value;
  if (!title) return;
  routines.unshift({ title, desc: cmd || 'Rotina personalizada.', trig, on: true, cmd });
  renderRoutines(); closeModal('routineModal');
  document.getElementById('rName').value = ''; document.getElementById('rCmd').value = '';
}

function setNetFilter(type, val, btn) {
  if (type === 'st') { netStFilter = val; document.querySelectorAll('#stChips .chip').forEach(c => c.classList.remove('active')); }
  else { netCatFilter = val; document.querySelectorAll('#catChips .chip').forEach(c => c.classList.remove('active')); }
  btn.classList.add('active'); renderNet();
}

function renderNet() {
  document.getElementById('netList').innerHTML = apps.map((a, i) => {
    const st = (a.wifi && a.data) ? 'Liberado' : (!a.wifi && !a.data) ? 'Restrito' : 'Parcial';
    const cls = st === 'Liberado' ? '' : st === 'Parcial' ? 'parcial' : 'restrito';
    if (netStFilter !== 'all' && st !== netStFilter) return '';
    if (netCatFilter !== 'all' && a.cat !== netCatFilter) return '';
    return `<div class="card"><div class="card-flex" style="margin-bottom:12px;"><div><div class="app-name">${a.name}</div><div style="font-size:0.78rem;color:var(--muted)">${a.cat}</div></div><span class="st-badge ${cls}">${st}</span></div><div class="card-flex" style="padding:6px 0;"><span>Wi-Fi</span><label class="sw"><input type="checkbox" ${a.wifi?'checked':''} onchange="apps[${i}].wifi=this.checked;renderNet()"><span class="sl"></span></label></div><div class="card-flex" style="padding:6px 0;"><span>Dados móveis</span><label class="sw"><input type="checkbox" ${a.data?'checked':''} onchange="apps[${i}].data=this.checked;renderNet()"><span class="sl"></span></label></div></div>`;
  }).join('');
}

function addLog(lvl, msg) {
  const ts = new Date().toTimeString().split(' ');
  termLogs.push({ ts, lvl, msg });
  if (termLogs.length > 60) termLogs.shift();
  const box = document.getElementById('termBox');
  box.innerHTML = termLogs.map(l => `<div class="t-${l.lvl}">${l.ts} &nbsp;${l.lvl} &nbsp;${l.msg}</div>`).join('');
  box.scrollTop = box.scrollHeight;
}

function execCmd(c) {
  const inp = document.getElementById('cmdInput');
  const cmd = (c || inp.value).trim();
  if (!cmd) return;
  addLog('SYS', `$ ${cmd}`);
  if (cmd === 'help') addLog('INFO', 'Comandos: help, status, list packages, watchdog, clear');
  else if (cmd === 'status') addLog('INFO', `Service: ${online?'ONLINE':'OFFLINE'} | Mode: ${debugMode} | Watchdog: OK`);
  else if (cmd === 'list packages') apps.forEach(a => addLog('INFO', `package:${a.pkg}`));
  else if (cmd === 'watchdog') addLog('SYS', 'kernel: watchdog: soft lockup check passed (0ms hang)');
  else if (cmd === 'clear') { termLogs.length = 0; document.getElementById('termBox').innerHTML = ''; }
  else addLog('ERROR', `sh: ${cmd}: comando não encontrado`);
  if (!c) inp.value = '';
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function confirmPair() {
  if (document.getElementById('pCode').value.length === 6) {
    paired = true; updateStatusUI(); closeModal('pairModal');
    addLog('SYS', `Pareado em 127.0.0.1:${document.getElementById('pPort').value}`);
  }
}

setInterval(() => {
  if (!online || !document.getElementById('monToggle').checked) return;
  secs++;
  const m = Math.floor(secs / 60), s = String(secs % 60).padStart(2, '0');
  document.getElementById('uptimeVal').textContent = `${m}:${s}`;
  const r = Math.floor(630 + Math.random() * 90), ipc = +(6.5 + Math.random() * 4).toFixed(1), op = Math.floor(1550 + Math.random() * 350);
  ramHist.push(r); ramHist.shift();
  ipcHist.push(ipc); ipcHist.shift();
  opsHist.push(op); opsHist.shift();
  document.getElementById('ramNum').innerHTML = `${r} <small>MB</small>`;
  document.getElementById('bigRamNum').innerHTML = `${r} <small>MB</small>`;
  document.getElementById('ipcNum').innerHTML = `${ipc} <small>ms</small>`;
  document.getElementById('opsNum').innerHTML = `${op} <small>ops/s</small>`;
  if (activeTab === 'dash') drawAllCharts();
  addLog(r > 690 ? 'WARN' : 'INFO', r > 690 ? `Uso de RAM elevado: ${r} MB` : `kernel: [watchdog] pet_watchdog CPU0-7 healthy (${ipc} ms)`);
}, 2500);

renderApps(); renderRoutines(); renderNet();
addLog('SYS', 'Kernel & Watchdog bridge inicializado (UID 1000 / ADB)');
setTimeout(drawAllCharts, 150);
function iniciarPareamentoReal() {
  if (window.AndroidBridge) {
    // Chama o Kotlin: inicia busca mDNS, manda notificação e abre Opções do Desenvolvedor
    window.AndroidBridge.startWirelessPairing();
  } else {
    openModal('pairModal');
  }
}

// Chamada automaticamente pelo Kotlin quando o pareamento na notificação dá certo
function onNativePairedSuccess(port) {
  paired = true;
  online = true;
  desbloquearPainel();
  updateStatusUI();
  addLog('SYS', `ADB Wireless pareado com sucesso na porta ${port} (UID 2000)`);
  verificarAppsInstaladosReais();
  execCmd('logcat -d -t 25');
}

function desbloquearPainel() {
  const lock = document.getElementById('lockScreen');
  if (lock) lock.style.display = 'none';

  const header = document.querySelector('.header');
  const main = document.querySelector('.wrap');
  const nav = document.querySelector('.nav-pill');

  if (header) header.style.display = 'flex';
  if (main) main.style.display = 'block';
  if (nav) nav.style.display = 'flex';

  drawAllCharts();
}

function verificarAppsInstaladosReais() {
  if (!window.AndroidBridge) return;
  apps.forEach((a, idx) => {
    const instalado = window.AndroidBridge.isPackageInstalled(a.pkg);
    a.installed = instalado;
  });
  renderApps();
}
function iniciarPareamentoReal() {
  if (window.AndroidBridge) {
    window.AndroidBridge.startWirelessPairing();
  } 
}

function onNativePairedSuccess(port, code) {
  paired = true;
  online = true;
  desbloquearPainel();
  updateStatusUI();
  addLog('SYS', `ADB Wireless pareado na porta ${port} (código ${code})`);
  verificarAppsInstaladosReais();
  if (window.AndroidBridge) {
    const out = window.AndroidBridge.runShell('logcat -d -t 20');
    out.split('\n').forEach(line => { if (line.trim()) addLog('INFO', line); });
  }
}

function desbloquearPainel() {
  const lock = document.getElementById('lockScreen');
  if (lock) lock.style.display = 'none';
  drawAllCharts();
}

function verificarAppsInstaladosReais() {
  if (!window.AndroidBridge) return;
  apps.forEach(a => {
    a.installed = window.AndroidBridge.isPackageInstalled(a.pkg);
  });
  renderApps();
}

function renderApps() {
  const q = document.getElementById('appSearch').value.toLowerCase();
  document.getElementById('appsList').innerHTML = apps
    .filter(a => a.name.toLowerCase().includes(q) || a.pkg.includes(q))
    .map((a, idx) => {
      const statusTxt = a.installed === false ? 'Não instalado' : `${a.perms.filter(Boolean).length} de 4 permissões`;
      const opacity = a.installed === false ? 'opacity:0.45;' : '';
      return `<div class="app-item" style="${opacity}" onclick="${a.installed === false ? '' : `openAppModal(${idx})`}">
        <div class="avatar">${a.init}</div>
        <div class="app-info">
          <div class="app-name">${a.name}</div>
          <div class="app-pkg">${a.pkg}</div>
          <div class="app-meta">${a.cat} • ${statusTxt}</div>
        </div>
        <span style="color:var(--muted)">${a.installed === false ? '✕' : '›'}</span>
      </div>`;
    }).join('');
}

const _oldExecCmd = execCmd;
execCmd = function(c) {
  const inp = document.getElementById('cmdInput');
  const cmd = (c || inp.value).trim();
  if (!cmd) return;
  if (window.AndroidBridge && cmd !== 'help' && cmd !== 'clear' && cmd !== 'status') {
    addLog('SYS', `$ ${cmd}`);
    const res = window.AndroidBridge.runShell(cmd);
    res.split('\n').forEach(l => { if (l.trim()) addLog('INFO', l); });
    if (!c) inp.value = '';
    return;
  }
  _oldExecCmd(c);
};

verificarAppsInstaladosReais();
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const boot = document.getElementById('bootScreen');
    if (boot) {
      boot.style.opacity = '0';
      setTimeout(() => boot.remove(), 500);
    }
  }, 2200);
});
const lockI18n = {
  pt: { desc: "Pareie o dispositivo via Depuração sem fio para liberar o acesso ao sistema.", btn: "Parear via Opções do Desenvolvedor" },
  en: { desc: "Pair the device via Wireless Debugging to unlock system access.", btn: "Pair via Developer Options" },
  es: { desc: "Vincule el dispositivo mediante Depuración inalámbrica para desbloquear el acceso.", btn: "Vincular en Opciones de desarrollador" },
  de: { desc: "Koppeln Sie das Gerät über WLAN-Debugging, um den Systemzugriff freizuschalten.", btn: "Über Entwickleroptionen koppeln" },
  fr: { desc: "Appairez l'appareil via le débogage sans fil pour déverrouiller l'accès.", btn: "Appairer via Options pour les développeurs" },
  pl: { desc: "Sparuj urządzenie przez debugowanie Wi-Fi, aby odblokować dostęp.", btn: "Paruj w Opcjach programistycznych" },
  zh: { desc: "通过无线调试配对设备以解锁系统访问权限。", btn: "通过开发者选项配对" },
  ar: { desc: "قم بإقران الجهاز عبر تصحيح الأخطاء اللاسلكي لفتح الوصول إلى النظام.", btn: "الإقران عبر خيارات المطور" }
};

function aplicarIdiomaDoSistema() {
  let sysLang = (navigator.language || 'pt').slice(0, 2).toLowerCase();
  if (window.AndroidBridge && typeof window.AndroidBridge.getSystemLanguage === 'function') {
    sysLang = window.AndroidBridge.getSystemLanguage().slice(0, 2).toLowerCase();
  }
  const chosen = lockI18n[sysLang] ? sysLang : 'en';
  const descEl = document.getElementById('lockDesc');
  const btnEl = document.getElementById('lockBtn');
  if (descEl) descEl.textContent = lockI18n[chosen].desc;
  if (btnEl) btnEl.textContent = lockI18n[chosen].btn;
  if (typeof setLang === 'function' && i18n[chosen]) setLang(chosen);
}

aplicarIdiomaDoSistema();
setTimeout(aplicarIdiomaDoSistema, 400);
