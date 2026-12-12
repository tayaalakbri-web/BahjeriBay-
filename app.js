
'use strict';

/* ==================== البيانات ==================== */
const banks = [
    { name: "شركة المشقاص للصرافة",  owner: "عمر سعيد عمر باحجري",   acc: "254085733",  color: "#005A3C", logo: "logo_amqy.png",       type: "company", pkg: "omqy.jawal" },
    { name: "شركة المحضار للصرافة",  owner: "عمر سعيد عمر باحجري",   acc: "90547",      color: "#0F1F4A", logo: "logo_mahdhar.png",    type: "company", pkg: "onyxremittance.ultimate.com.almehdar" },
    { name: "شركة بن دول للصرافة",   owner: "محمد سعيد عمر باحجري",  acc: "23155897",   color: "#1A2B50", logo: "logo_bindoul.png",    type: "company", pkg: "com.ebda3soft.EXC.BinDowal" },
    { name: "بنك بن دول",            owner: "محمد سعيد عمر باحجري",  acc: "271844",     color: "#0F1F4A", logo: "logo_bindoulbnk.png", type: "bank",    pkg: "com.mobile.newdemobanking" },
    { name: "شركة البسيري للصرافة",  owner: "احمد سعيد عمر باحجري",  acc: "239108048",  color: "#1D3E92", logo: "logo_busairi.png",    type: "company", pkg: "com.ebda3soft.EXC.albusairi" },
    { name: "بنك حضرموت",            owner: "مطعم باحجري بحضرموت",   acc: "49498",      color: "#0A2A5E", logo: "logo_hadhramout.png", type: "bank",    pkg: "com.icsfs.hadhramout" },
    { name: "بنك القطيبي",           owner: "محمد سعيد عمر باحجري",  acc: "92836680",   color: "#9CCC3C", logo: "logo_kutibi.png",     type: "bank",    pkg: "com.qtbbank.alqutaibi" },
    { name: "بنك الكريمي يمني",      owner: "محمد سعيد عمر باحجري",  acc: "3096314848", color: "#6B2DAB", logo: "logo_kuraimi.png",    type: "bank",    pkg: "com.KuraimiBank" },
    { name: "بنك الكريمي سعودي",     owner: "محمد سعيد عمر باحجري",  acc: "3096252233", color: "#6B2DAB", logo: "logo_kuraimi.png",    type: "bank",    pkg: "com.KuraimiBank" },
    { name: "بنك عدن",               owner: "عمر سعيد عمر باحجري",   acc: "108693",     color: "#4B0D0D", logo: "logo_aden_b.png",     type: "bank",    pkg: "com.AamalTech.Aden_Bank" },
    { name: "شركة عدن للصرافة",      owner: "عمر سعيد عمر باحجري",   acc: "1226088",    color: "#7A1515", logo: "logo_aden_s.png",     type: "company", pkg: "com.ebda3soft.EXC.aden" },
    { name: "شركة الطريحي للصرافة",  owner: "عمر سعيد عمر باحجري",   acc: "2311860",    color: "#1E3A7A", logo: "logo_aden_t.png",     type: "company", pkg: "com.ebda3soft.EXC.turaihi" },
    { name: "الكريمي حاسب",          owner: "مطعم باحجري",           acc: "992618",     color: "#7B3FB0", logo: "logo_kuraimipay.png", type: "wallet",  pkg: "com.KuraimiBank" },
    { name: "بن دول باي",            owner: "مطعم باحجري",           acc: "103395",     color: "#1E4A8C", logo: "logo_bindoul_pay.png",type: "wallet",  pkg: "com.bindowal.wallet" },
    { name: "قروشي",               owner: "مطعم سعيد عمر باحجري واولادة", acc:"2672801",    color: "#CE9F6E", logo: "logo_groshi.png",type: "wallet",  pkg:  "com.hadhramoutbank.groshe" },
    { name: "بي كاش",                owner: "مطعم باحجري",           acc: "055366",     color: "#2E5A9A", logo: "logo_b_cach.png",     type: "wallet",  pkg: "vertocore.apps.cashless.bpay.prod" },
    { name: "عدن كاش",               owner: "مطعم باحجري",           acc: "1179601",    color: "#4B0D0D", logo: "logo_aden_cach.png",  type: "wallet",  pkg: "com.adenBank.adenCash" },
    { name: "تمكين",                 owner: "مطعم باحجري",           acc: "48932",      color: "#0A5868", logo: "tmkin.png",           type: "wallet",  pkg: "com.aamal_tech.tamkeen_wallet" }
];

/* ==================== الأيقونات ==================== */
const ICON_COPY   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
const ICON_CHECK  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const ICON_STAR   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
const ICON_STAR_F = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
const ICON_QR     = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`;
const ICON_WA     = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

/* ==================== العناصر ==================== */
const $ = id => document.getElementById(id);
const grid         = $('bankList');
const searchInp    = $('searchInput');
const filtersBox   = $('filters');
const emptyState   = $('emptyState');
const results      = $('results');
const toast        = $('toast');
const toastMsg     = $('toastMsg');
const toastProgress= $('toastProgress');
const scrollProg   = $('scrollProgress');
const historySection = $('historySection');
const historyList  = $('historyList');
const themeToggle  = $('themeToggle');
const themeIcon    = $('themeIcon');
const themeText    = $('themeText');
const qrModal      = $('qrModal');
const qrImage      = $('qrImage');
const qrAcc        = $('qrAcc');
const qrBankName   = $('qrBankName');
const metaTheme    = $('metaTheme');

let currentFilter = 'all';
let toastTimer = null;

const isAvailable = acc => acc && acc !== '#' && acc !== 'سيتم إضافته';
const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ==================== PWA ==================== */
(function setupManifest() {
    const iconSvg = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="40" fill="#0f172a"/><text x="96" y="128" font-size="88" text-anchor="middle" fill="#10b981" font-family="sans-serif" font-weight="800">ب</text></svg>`)}`;
    const manifest = {
        name: "مطعم باحجري — بوابة الدفع", short_name: "باحجري",
        description: "بوابة الدفع الإلكتروني لمطعم باحجري",
        start_url: ".", display: "standalone", orientation: "portrait",
        background_color: "#0f172a", theme_color: "#0f172a",
        icons: [
            { src: iconSvg, sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
            { src: iconSvg, sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" }
        ]
    };
    $('manifestLink').href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifest));
})();

/* ==================== المفضلة ==================== */
function getFavs() { try { return JSON.parse(localStorage.getItem('bahjri_favs') || '[]'); } catch { return []; } }
function toggleFav(name) {
    const favs = getFavs();
    const i = favs.indexOf(name);
    if (i > -1) favs.splice(i, 1); else favs.push(name);
    localStorage.setItem('bahjri_favs', JSON.stringify(favs));
    return i === -1;
}

/* ==================== سجل النسخ ==================== */
function getHistory() { try { return JSON.parse(localStorage.getItem('bahjri_history') || '[]'); } catch { return []; } }
function addHistory(bank) {
    let hist = getHistory().filter(h => h.acc !== bank.acc);
    hist.unshift({ acc: bank.acc, name: bank.name, color: bank.color });
    hist = hist.slice(0, 5);
    localStorage.setItem('bahjri_history', JSON.stringify(hist));
    renderHistory();
}
function renderHistory() {
    const hist = getHistory();
    if (!hist.length) { historySection.classList.remove('show'); return; }
    historySection.classList.add('show');
    historyList.innerHTML = '';
    hist.forEach(h => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <span class="history-dot" style="background:${h.color}"></span>
            <div class="history-info">
                <div class="history-name">${h.name}</div>
                <div class="history-acc">${h.acc}</div>
            </div>
            <button class="history-copy" data-copy="${h.acc}">نسخ</button>
        `;
        historyList.appendChild(item);
    });
}
$('clearHistory').addEventListener('click', () => {
    localStorage.removeItem('bahjri_history');
    renderHistory();
    showToast('تم مسح السجل');
});

/* ==================== الوضع الليلي ==================== */
function getTheme() {
    const stored = localStorage.getItem('bahjri_theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bahjri_theme', theme);
    metaTheme.content = theme === 'dark' ? '#030712' : '#0f172a';
    if (theme === 'dark') {
        themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
        themeText.textContent = 'نهاري';
    } else {
        themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
        themeText.textContent = 'ليلي';
    }
}
applyTheme(getTheme());
themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? '🌙 الوضع الليلي مفعّل' : '☀️ الوضع النهاري مفعّل');
});

/* ==================== الساعة ==================== */
function updateClock() {
    const now = new Date();
    $('clock').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
updateClock();
setInterval(updateClock, 1000);

/* ==================== العدّاد ==================== */
function animateCount(el, target, dur = 900) {
    const start = parseInt(el.textContent) || 0;
    if (start === target) return;
    const t0 = performance.now();
    function step(t) {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(start + (target - start) * eased);
        if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/* ==================== تأثير 3D التفاعلي ==================== */
function attachTilt(card) {
    let rafId = null;

    function onMove(e) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;

            card.style.setProperty('--mx', x + 'px');
            card.style.setProperty('--my', y + 'px');

            const rx = ((y - cy) / cy) * -9;
            const ry = ((x - cx) / cx) * 9;

            card.style.transition = 'transform .12s ease-out, box-shadow .4s';
            card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.02)`;
        });
    }

    function onLeave() {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transition = 'transform .55s cubic-bezier(.2,.8,.3,1), box-shadow .4s';
        card.style.transform = '';
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
    }

    card.addEventListener('mousemove', onMove, { passive: true });
    card.addEventListener('mouseleave', onLeave);
}

/* ==================== فتح التطبيق عبر intent:// ==================== */
function openAppByPackage(pkg) {
    if (!pkg) return;
    if (!/Android/i.test(navigator.userAgent)) return;

    const storeUrl = `https://play.google.com/store/apps/details?id=${encodeURIComponent(pkg)}`;

    const intentUrl =
        `intent://#Intent;` +
        `action=android.intent.action.MAIN;` +
        `category=android.intent.category.LAUNCHER;` +
        `package=${encodeURIComponent(pkg)};` +
        `S.browser_fallback_url=${encodeURIComponent(storeUrl)};` +
        `end`;

    window.location.href = intentUrl;
}

/* ==================== رسم البطاقات ==================== */
function render(animated = true) {
    const query = searchInp.value.trim().toLowerCase();
    const favs = getFavs();

    const list = banks.filter(b => {
        let typeOk;
        if (currentFilter === 'favorites') typeOk = favs.includes(b.name);
        else if (currentFilter === 'all') typeOk = true;
        else typeOk = b.type === currentFilter;
        const textOk = !query ||
            b.name.toLowerCase().includes(query) ||
            b.owner.toLowerCase().includes(query) ||
            String(b.acc).includes(query);
        return typeOk && textOk;
    });

    if (!list.length) {
        emptyState.classList.add('show');
        results.innerHTML = '';
        grid.innerHTML = '';
        return;
    }
    emptyState.classList.remove('show');

    const availableCount = list.filter(b => isAvailable(b.acc)).length;
    results.innerHTML = `<span class="count"><b id="resultNum">0</b> حساب متاح من ${list.length}</span>`;
    animateCount($('resultNum'), availableCount, 600);

    grid.innerHTML = '';

    const frag = document.createDocumentFragment();

    list.forEach((bank, i) => {
        const available = isAvailable(bank.acc);
        const fav = favs.includes(bank.name);

        const wrap = document.createElement('div');
        wrap.className = 'card-wrap';
        wrap.setAttribute('role', 'listitem');
        if (animated) wrap.style.animationDelay = Math.min(i * 60, 600) + 'ms';

        const card = document.createElement('article');
        card.className = 'card';
        card.style.setProperty('--bank-color', available ? bank.color : '#64748b');

        card.innerHTML = `
            <div class="card-bg"></div>
            <div class="card-shine"></div>
            <div class="card-content">
                <div class="card-top">
                    <div class="card-info">
                        <h3 class="card-name">${bank.name}</h3>
                        <span class="card-owner">${bank.owner}</span>
                    </div>
                    <div class="card-logo">
                        <img src="${bank.logo}" alt="${bank.name}" loading="lazy" width="50" height="50">
                    </div>
                </div>
                <div class="acc-wrap">
                    <span class="acc-label">رقم الحساب</span>
                    <div class="acc-num ${available ? '' : 'unavailable'}"
                         ${available ? `data-copy="${bank.acc}" data-open-app="0" title="انقر للنسخ"` : ''}>
                        ${available ? bank.acc : 'غير متوفر حالياً'}
                    </div>
                </div>
                <div class="card-actions">
                    <button class="icon-btn primary copy-btn" ${available ? `data-copy="${bank.acc}" data-pkg="${bank.pkg || ''}" data-open-app="1"` : 'disabled'} aria-label="نسخ وفتح">
                        ${available ? ICON_COPY : ICON_CHECK}
                        <span class="btn-label">نسخ وفتح</span>
                    </button>
                    <button class="icon-btn qr-btn" ${available ? `data-qr="${bank.acc}"` : 'disabled'} aria-label="QR">
                        ${ICON_QR}
                        <span>QR</span>
                    </button>
                    <button class="icon-btn fav-btn ${fav ? 'active' : ''}" data-fav="${bank.name}" aria-label="مفضلة">
                        ${fav ? ICON_STAR_F : ICON_STAR}
                    </button>
                    <a class="icon-btn wa" href="https://wa.me/?text=${encodeURIComponent('حساب ' + bank.name + ' — ' + bank.owner + '\nالرقم: ' + bank.acc)}" target="_blank" rel="noopener" aria-label="واتساب">
                        ${ICON_WA}
                    </a>
                </div>
            </div>
        `;

        const img = card.querySelector('img');
        img.addEventListener('error', () => {
            const circle = img.parentElement;
            img.remove();
            const fb = document.createElement('span');
            fb.className = 'fallback';
            fb.textContent = bank.name.trim().charAt(0);
            circle.appendChild(fb);
        }, { once: true });

        if (available && canHover()) {
            attachTilt(card);
        }

        wrap.appendChild(card);
        frag.appendChild(wrap);
    });

    grid.appendChild(frag);
}

/* ==================== تأثير الموجة ==================== */
function createRipple(el, e) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = (e ? e.clientX : rect.left + rect.width / 2) - rect.left;
    const y = (e ? e.clientY : rect.top + rect.height / 2) - rect.top;
    const ripple = document.createElement('span');
    ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,.5);transform:scale(0);pointer-events:none;
        width:${size}px;height:${size}px;left:${x - size/2}px;top:${y - size/2}px;
        animation:rippleAnim .65s ease-out forwards;`;
    el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
}
const style = document.createElement('style');
style.textContent = '@keyframes rippleAnim { to { transform: scale(3); opacity: 0; } }';
document.head.appendChild(style);

/* ==================== الكونفيتي ==================== */
function burstConfetti(x, y) {
    const colors = ['#10b981', '#34d399', '#059669', '#fbbf24', '#f59e0b', '#3b82f6', '#fff'];
    const count = 18;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'confetti';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.background = colors[i % colors.length];
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
        const dist = 55 + Math.random() * 80;
        p.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
        p.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
        p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1000);
    }
}

/* ==================== النسخ وفتح التطبيق ==================== */
function copyText(text, sourceEl, evX, evY, bankName, shouldOpenApp = false, pkg = '') {
    let copied = false;
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText =
            'position:fixed;top:0;left:0;width:1px;height:1px;' +
            'opacity:0;pointer-events:none;font-size:16px;border:0;padding:0;';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, text.length);
        copied = document.execCommand('copy');
        ta.remove();
    } catch (err) {
        copied = false;
    }

    if (!copied && navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(() => {});
    }

    if (evX !== undefined) burstConfetti(evX, evY);

    const bank = banks.find(b => b.acc === text);
    if (bank) addHistory(bank);

    if (shouldOpenApp) {
        showToast('✅ تم النسخ — جارٍ فتح التطبيق...');
    } else {
        showToast(bankName ? `✅ تم نسخ حساب ${bankName}` : '✅ تم نسخ الرقم بنجاح');
    }

    if (sourceEl) {
        const card = sourceEl.closest('.card');
        const btn = sourceEl.classList.contains('copy-btn')
            ? sourceEl
            : card ? card.querySelector('.copy-btn') : null;

        if (card) {
            card.classList.add('success');
            setTimeout(() => card.classList.remove('success'), 900);
        }
        if (btn && !btn.disabled) {
            const label = btn.querySelector('.btn-label');
            const original = label ? label.textContent : '';
            const svg = btn.querySelector('svg');
            const originalSvg = svg ? svg.outerHTML : '';

            btn.classList.add('copied');
            if (label) label.textContent = 'تم';
            if (svg) btn.querySelector('svg').outerHTML = ICON_CHECK;

            setTimeout(() => {
                btn.classList.remove('copied');
                if (label) label.textContent = original;
                const curSvg = btn.querySelector('svg');
                if (curSvg && originalSvg) curSvg.outerHTML = originalSvg;
            }, 1600);
        }
    }

    if (shouldOpenApp && pkg) {
        openAppByPackage(pkg);
    }
}

/* ==================== التوست ==================== */
function showToast(message, isError) {
    clearTimeout(toastTimer);
    toastMsg.textContent = message;
    toast.classList.toggle('error', !!isError);
    toast.classList.remove('show');
    toastProgress.style.animation = 'none';
    void toastProgress.offsetWidth;
    toastProgress.style.animation = '';
    requestAnimationFrame(() => toast.classList.add('show'));
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ==================== QR ==================== */
function openQR(bank) {
    qrBankName.textContent = bank.name;
    qrAcc.textContent = bank.acc;
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=8&data=${encodeURIComponent(bank.acc)}`;
    qrImage.alt = `QR لحساب ${bank.name}`;
    qrModal.classList.add('show');
}
$('qrClose').addEventListener('click', () => qrModal.classList.remove('show'));
qrModal.addEventListener('click', e => { if (e.target === qrModal) qrModal.classList.remove('show'); });
qrAcc.addEventListener('click', () => {
    copyText(qrAcc.textContent, null, window.innerWidth / 2, window.innerHeight / 2);
});

/* ==================== الأحداث ==================== */
grid.addEventListener('click', e => {
    const copyTarget = e.target.closest('[data-copy]');
    if (copyTarget && !copyTarget.disabled) {
        const bank = banks.find(b => b.acc === copyTarget.dataset.copy);
        const shouldOpen = copyTarget.dataset.openApp === '1';
        const pkg = copyTarget.dataset.pkg || (bank ? bank.pkg : '');
        copyText(copyTarget.dataset.copy, copyTarget, e.clientX, e.clientY, bank ? bank.name : null, shouldOpen, pkg);
        return;
    }
    const qrTarget = e.target.closest('[data-qr]');
    if (qrTarget && !qrTarget.disabled) {
        const bank = banks.find(b => b.acc === qrTarget.dataset.qr);
        if (bank) openQR(bank);
        return;
    }
    const favTarget = e.target.closest('[data-fav]');
    if (favTarget) {
        const added = toggleFav(favTarget.dataset.fav);
        if (added) {
            favTarget.classList.add('active');
            favTarget.innerHTML = ICON_STAR_F;
            showToast('⭐ أضيف إلى المفضلة');
        } else {
            favTarget.classList.remove('active');
            favTarget.innerHTML = ICON_STAR;
            showToast('أزيل من المفضلة');
            if (currentFilter === 'favorites') render(false);
        }
    }
});

historyList.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    copyText(btn.dataset.copy, null, e.clientX, e.clientY);
});

filtersBox.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    createRipple(chip, e);
    filtersBox.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.filter;
    grid.style.opacity = '0';
    setTimeout(() => {
        render();
        grid.style.opacity = '1';
    }, 150);
});

let searchTimer = null;
searchInp.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render(), 130);
});

/* ==================== شريط الإعلانات ==================== */
$('marqueeClose').addEventListener('click', () => {
    $('marquee').style.display = 'none';
    try { sessionStorage.setItem('bahjri_marquee', 'closed'); } catch {}
});
try {
    if (sessionStorage.getItem('bahjri_marquee') === 'closed') $('marquee').style.display = 'none';
} catch {}

/* ==================== شريط التمرير ==================== */
let scrollRaf;
window.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const total = h.scrollHeight - h.clientHeight;
        const p = total > 0 ? h.scrollTop / total : 0;
        scrollProg.style.transform = `scaleX(${p})`;
    });
}, { passive: true });

/* ==================== FAB المغناطيسي ==================== */
let fabRaf;
const fabContact = $('fabContact');
if (canHover()) {
    document.addEventListener('mousemove', e => {
        const rect = fabContact.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
            cancelAnimationFrame(fabRaf);
            fabRaf = requestAnimationFrame(() => {
                const pull = (1 - dist / 180) * 0.35;
                fabContact.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
            });
        } else {
            cancelAnimationFrame(fabRaf);
            fabContact.style.transform = '';
        }
    }, { passive: true });
}

/* ==================== التشغيل ==================== */
window.addEventListener('load', () => {
    setTimeout(() => $('splash').classList.add('hide'), 900);
    renderHistory();
});

render();
