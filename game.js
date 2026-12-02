(function () {
  const SAVE_KEY = 'maciek_clicker_save_v1';
  const LEADERBOARD_KEY = 'maciek_clicker_leaderboard_v1';
  const DATA = window.GAME_DATA;

  const defaultState = {
    pm: 0,
    totalPM: 0,
    totalClicks: 0,
    critCount: 0,
    driftCount: 0,
    goldenCaught: 0,
    talkCount: 0,
    bestRank: 99,
    nick: 'Gracz Maciek',
    chapterId: 1,
    upgrades: {},
    unlockedAch: {},
    soundOn: true,
    voiceOn: true,
    cutoutApplied: false
  };

  let state = loadState();
  let currentTab = 'click';
  let buyQty = 1; // 1, 10, or 'max'

  // Runtime transient state
  let driftCharge = 0; // 0..100
  let driftActiveUntil = 0;
  let frenzyActiveUntil = 0;
  let lastClickTime = 0;
  let speechTimer = null;
  let typewriterTimer = null;
  let prevRankPos = null;

  // DOM refs
  const el = {
    pmDisplay: document.getElementById('pm-display'),
    pmPerClick: document.getElementById('pm-per-click'),
    pmPerSec: document.getElementById('pm-per-sec'),
    totalMult: document.getElementById('total-mult'),
    storyTitle: document.getElementById('story-title'),
    storyReq: document.getElementById('story-req'),
    storyBarFill: document.getElementById('story-bar-fill'),
    driftWrap: document.getElementById('drift-wrap'),
    driftFill: document.getElementById('drift-fill'),
    driftPercent: document.getElementById('drift-percent'),
    driftStatusText: document.getElementById('drift-status-text'),
    stageWrapper: document.getElementById('stage-wrapper'),
    cameraRig: document.getElementById('camera-rig'),
    heroGroup: document.getElementById('hero-group'),
    scooterWrap: document.getElementById('scooter-svg-wrap'),
    maciekPhoto: document.getElementById('maciek-photo'),
    fxLayer: document.getElementById('fx-layer'),
    speechBubble: document.getElementById('speech-bubble'),
    speechText: document.getElementById('speech-text'),
    shopList: document.getElementById('shop-list'),
    rankingList: document.getElementById('ranking-list'),
    nickInput: document.getElementById('player-nick-input'),
    achGrid: document.getElementById('achievements-grid'),
    achCounter: document.getElementById('ach-counter'),
    toastContainer: document.getElementById('toast-container'),
    btnVoice: document.getElementById('btn-toggle-voice'),
    btnSound: document.getElementById('btn-toggle-sound'),
    btnReset: document.getElementById('btn-reset-save'),
    btnTalk: document.getElementById('btn-talk-maciek'),
    btnCutout: document.getElementById('btn-cutout-bg'),
    btnSaveProfile: document.getElementById('btn-save-profile'),
    btnShareScore: document.getElementById('btn-share-score'),
    drawerShop: document.getElementById('drawer-shop'),
    drawerRanking: document.getElementById('drawer-ranking'),
    btnOpenShop: document.getElementById('btn-open-shop'),
    btnCloseShop: document.getElementById('btn-close-shop'),
    btnOpenRanking: document.getElementById('btn-open-ranking'),
    btnCloseRanking: document.getElementById('btn-close-ranking'),
    btnResetUpgrades: document.getElementById('btn-reset-upgrades')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(defaultState),
        ...parsed,
        upgrades: parsed.upgrades || {},
        unlockedAch: parsed.unlockedAch || {}
      };
      return merged;
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // Ignoruj limity storage
    }
  }

  function fmt(num) {
    if (num < 1000) return Math.floor(num).toLocaleString('pl-PL');
    const suffixes = ['', 'tys.', 'mln', 'mld', 'bln', 'bld', 'trl'];
    const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(Math.abs(num)) / 3));
    if (tier === 0) return Math.floor(num).toLocaleString('pl-PL');
    const scaled = num / Math.pow(10, tier * 3);
    return scaled.toFixed(scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2).replace('.', ',') + ' ' + suffixes[tier];
  }

  // Obliczanie statystyk i mnożników
  function getStats() {
    let baseClick = 1;
    let basePassive = 0;
    let allMult = 1;
    let clickMult = 1;
    let passiveMult = 1;
    let critChance = 0.05; // 5% bazowej szansy na krytyk
    let driftDuration = 12; // 12s bazowo

    for (const u of DATA.upgrades) {
      const lvl = state.upgrades[u.id] || 0;
      if (lvl <= 0) continue;
      if (u.type === 'click') baseClick += u.power * lvl;
      else if (u.type === 'passive') basePassive += u.power * lvl;
      else if (u.type === 'tuning_all_mult') allMult *= Math.pow(u.power, lvl);
      else if (u.type === 'tuning_click_mult') clickMult *= Math.pow(u.power, lvl);
      else if (u.type === 'tuning_passive_mult') passiveMult *= Math.pow(u.power, lvl);
      else if (u.type === 'tuning_crit') critChance += u.power * lvl;
      else if (u.type === 'tuning_drift_time') driftDuration += u.power * lvl;
    }

    const now = Date.now();
    const isDrift = now < driftActiveUntil;
    const isFrenzy = now < frenzyActiveUntil;
    const tempMult = (isDrift ? 3 : 1) * (isFrenzy ? 5 : 1);

    const perClick = baseClick * clickMult * allMult * tempMult;
    const perSec = basePassive * passiveMult * allMult * tempMult;

    return {
      perClick,
      perSec,
      totalMult: allMult * tempMult,
      critChance: Math.min(0.75, critChance),
      driftDuration,
      isDrift,
      isFrenzy
    };
  }

  // Koszt ulepszeń: cenaBazowa * 1.15^poziom
  function getUpgradePrice(upg, level) {
    return Math.ceil(upg.baseCost * Math.pow(1.15, level));
  }

  function getBulkPurchaseInfo(upg, qtyMode) {
    const currentLvl = state.upgrades[upg.id] || 0;
    const maxAllowed = upg.maxLevel ? upg.maxLevel - currentLvl : 9999;
    if (maxAllowed <= 0) return { count: 0, totalCost: 0, maxed: true };

    if (qtyMode === 'max') {
      let count = 0;
      let totalCost = 0;
      let budget = state.pm;
      while (count < maxAllowed) {
        const nextCost = getUpgradePrice(upg, currentLvl + count);
        if (budget >= nextCost) {
          budget -= nextCost;
          totalCost += nextCost;
          count++;
        } else {
          break;
        }
      }
      if (count === 0) {
        return { count: 1, totalCost: getUpgradePrice(upg, currentLvl), maxed: false };
      }
      return { count, totalCost, maxed: false };
    }

    const want = Math.min(qtyMode, maxAllowed);
    let totalCost = 0;
    for (let i = 0; i < want; i++) {
      totalCost += getUpgradePrice(upg, currentLvl + i);
    }
    return { count: want, totalCost, maxed: false };
  }

  function showToast(msg, variant = '') {
    const t = document.createElement('div');
    t.className = 'toast ' + variant;
    t.textContent = msg;
    el.toastContainer.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateY(-10px)';
      t.style.transition = 'all 0.3s ease';
      setTimeout(() => t.remove(), 320);
    }, 3200);
  }

  let lastGangQuoteIdx = -1;
  let gangSpeechTimer = null;

  function triggerGangVisit() {
    const gangEl = document.getElementById('chef-gang');
    const bubble = document.getElementById('gang-speech-bubble');
    const textEl = document.getElementById('gang-speech-text');
    if (!gangEl || !bubble || !textEl || !DATA.gangQuotes || !DATA.gangQuotes.length) return;

    let idx = Math.floor(Math.random() * DATA.gangQuotes.length);
    if (idx === lastGangQuoteIdx && DATA.gangQuotes.length > 1) {
      idx = (idx + 1) % DATA.gangQuotes.length;
    }
    lastGangQuoteIdx = idx;
    const quote = DATA.gangQuotes[idx];

    if (gangSpeechTimer) clearTimeout(gangSpeechTimer);
    gangEl.classList.add('gang-visiting');
    textEl.textContent = quote;
    bubble.classList.add('visible');

    if (!el.speechBubble.classList.contains('visible')) {
      window.GameAudio.speak(quote);
    }

    gangSpeechTimer = setTimeout(() => {
      gangEl.classList.remove('gang-visiting');
      bubble.classList.remove('visible');
    }, 8500);
  }

  // Scenka z przybliżeniem (Zoom-in), Dymkiem Myśli i Polskim Głosem (TTS)
  function triggerMaciekScene(text) {
    if (speechTimer) clearTimeout(speechTimer);
    if (typewriterTimer) clearInterval(typewriterTimer);

    el.cameraRig.classList.add('zoomed-in');
    el.speechBubble.classList.add('visible');
    el.speechText.textContent = '';

    window.GameAudio.speak(text);

    let i = 0;
    typewriterTimer = setInterval(() => {
      i++;
      el.speechText.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }
    }, 24);

    speechTimer = setTimeout(() => {
      el.cameraRig.classList.remove('zoomed-in');
      el.speechBubble.classList.remove('visible');
    }, Math.max(4200, text.length * 65));
  }

  function triggerScreenShake() {
    document.body.classList.remove('screen-shake');
    void document.body.offsetWidth;
    document.body.classList.add('screen-shake');
    setTimeout(() => document.body.classList.remove('screen-shake'), 360);
  }

  function spawnScreenFireworks(count = 24) {
    const icons = ['🪙', '⭐', '⚡', '🏆', '💎', '✨', '🔥'];
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.48;
    for (let i = 0; i < count; i++) {
      const fw = document.createElement('div');
      fw.className = 'screen-firework';
      fw.textContent = icons[i % icons.length];
      fw.style.left = (cx + (Math.random() - 0.5) * 180) + 'px';
      fw.style.top = (cy + (Math.random() - 0.5) * 120) + 'px';
      const angle = Math.random() * Math.PI * 2;
      const dist = 160 + Math.random() * 420;
      fw.style.setProperty('--fx', Math.cos(angle) * dist + 'px');
      fw.style.setProperty('--fy', Math.sin(angle) * dist + 'px');
      document.body.appendChild(fw);
      setTimeout(() => fw.remove(), 1260);
    }
  }

  function initBackgroundParticles() {
    const layer = document.getElementById('bg-particles-layer');
    if (!layer) return;
    const icons = ['💎', '⭐', '🌟', '💠', '✨'];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement('div');
      p.className = 'bg-float-item';
      p.textContent = icons[i % icons.length];
      p.style.left = (Math.random() * 98) + 'vw';
      p.style.animationDuration = (4.5 + Math.random() * 6.5) + 's';
      p.style.animationDelay = (-Math.random() * 10) + 's';
      p.style.fontSize = (1.1 + Math.random() * 1.3) + 'rem';
      layer.appendChild(p);
    }
  }

  function spawnGoldenBurst(count = 14, originX = null, originY = null) {
    const rect = el.stageWrapper.getBoundingClientRect();
    const cx = originX !== null ? originX : rect.width * 0.5;
    const cy = originY !== null ? originY : rect.height * 0.45;
    const icons = ['🪙', '⭐', '⚡', '🏆', '💎'];

    for (let i = 0; i < count; i++) {
      const pop = document.createElement('div');
      pop.className = 'golden-pop';
      pop.textContent = icons[i % icons.length];
      pop.style.left = cx + 'px';
      pop.style.top = cy + 'px';
      const gx = (Math.random() - 0.5) * 260;
      const gy = -(60 + Math.random() * 140);
      pop.style.setProperty('--gx', gx + 'px');
      pop.style.setProperty('--gy', gy + 'px');
      el.fxLayer.appendChild(pop);
      setTimeout(() => pop.remove(), 1020);
    }
  }

  function triggerHeroCelebrate() {
    el.heroGroup.classList.remove('celebrate');
    void el.heroGroup.offsetWidth;
    el.heroGroup.classList.add('celebrate');
    setTimeout(() => el.heroGroup.classList.remove('celebrate'), 580);
  }

  // Efekty cząsteczkowe na scenie 2D
  function spawnClickFX(clientX, clientY, amount, isCrit) {
    const rect = el.stageWrapper.getBoundingClientRect();
    const x = clientX ? clientX - rect.left : rect.width * 0.5;
    const y = clientY ? clientY - rect.top : rect.height * 0.55;

    // Fala uderzeniowa
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    el.fxLayer.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);

    // Unosząca się liczba
    const num = document.createElement('div');
    num.className = 'float-num' + (isCrit ? ' crit' : '');
    num.style.left = x + 'px';
    num.style.top = y + 'px';
    num.textContent = isCrit ? `KRYTYK x5! +${fmt(amount)}` : `+${fmt(amount)}`;
    el.fxLayer.appendChild(num);
    setTimeout(() => num.remove(), 920);

    // Złote elementy wyskakujące przy kliknięciu
    spawnGoldenBurst(isCrit ? 8 : 2, x, y);

    // Kolorowe iskry
    const colors = ['#16a34a', '#0284c7', '#ff6a00', '#eab308'];
    const count = isCrit ? 12 : 6;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'spark-dot';
      dot.style.left = x + 'px';
      dot.style.top = y + 'px';
      dot.style.background = colors[i % colors.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 35 + Math.random() * 55;
      dot.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      dot.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      el.fxLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 580);
    }

    // Zielony dym spod tylnego koła hulajnogi
    const smoke = document.createElement('div');
    smoke.className = 'smoke-puff';
    smoke.style.left = rect.width * 0.42 + 'px';
    smoke.style.top = rect.height * 0.78 + 'px';
    el.fxLayer.appendChild(smoke);
    setTimeout(() => smoke.remove(), 760);
  }

  // Obsługa kliknięcia na scenie
  function handleStageClick(e) {
    if (e.target.closest('.stage-toolbar')) return;

    const stats = getStats();
    const isCrit = Math.random() < stats.critChance;
    const gained = stats.perClick * (isCrit ? 5 : 1);

    state.pm += gained;
    state.totalPM += gained;
    state.totalClicks += 1;
    if (isCrit) state.critCount += 1;

    // Ugięcie zawieszenia 2D
    el.heroGroup.classList.remove('squish');
    void el.heroGroup.offsetWidth;
    el.heroGroup.classList.add('squish');
    setTimeout(() => el.heroGroup.classList.remove('squish'), 110);

    // Ładowanie paska Tokyo Drift
    lastClickTime = Date.now();
    if (!stats.isDrift) {
      driftCharge = Math.min(100, driftCharge + 8.5);
      if (driftCharge >= 100) {
        driftCharge = 0;
        driftActiveUntil = Date.now() + stats.driftDuration * 1000;
        state.driftCount += 1;
        window.GameAudio.driftStart();
        showToast(`🔥 TOKYO DRIFT OVERDRIVE! x3 na ${stats.driftDuration}s!`, 'pink');
      }
    }

    window.GameAudio.click(isCrit);
    spawnClickFX(e.clientX, e.clientY, gained, isCrit);
    if (isCrit) {
      triggerScreenShake();
      spawnScreenFireworks(14);
    }
    checkProgress();
    updateHUD();
  }

  function updateVisualTuning() {
    const show = (id, cond) => {
      const node = document.getElementById(id);
      if (node) node.style.display = cond ? 'block' : 'none';
    };
    show('tune-tape', (state.upgrades.tape || 0) > 0);
    show('tune-battery', (state.upgrades.battery_60v || 0) > 0);
    show('tune-vesc', (state.upgrades.vesc_ctrl || 0) > 0);
    show('tune-ali', (state.upgrades.ali_leds || 0) > 0 || (state.upgrades.ali_key || 0) > 0);
  }

  // Zakup ulepszenia
  function buyUpgrade(upgId) {
    const upg = DATA.upgrades.find((u) => u.id === upgId);
    if (!upg) return;
    const info = getBulkPurchaseInfo(upg, buyQty);
    if (info.maxed || info.count <= 0 || state.pm < info.totalCost) return;

    state.pm -= info.totalCost;
    const prevLvl = state.upgrades[upg.id] || 0;
    state.upgrades[upg.id] = prevLvl + info.count;

    window.GameAudio.buy();
    spawnGoldenBurst(16);
    spawnScreenFireworks(16);
    triggerHeroCelebrate();

    // Specjalne podświetlenie RGB na hulajnodze
    if (upg.id === 'rgb_deck') {
      el.scooterWrap.classList.add('rgb-underglow');
    }

    // Ważny zakup wywołuje zoom-in i komentarz Maćka
    if (prevLvl === 0 && (upg.tab === 'tuning' || upg.id === 'mak_combo' || upg.id === 'soldering_gold' || upg.id === 'ali_vip')) {
      triggerMaciekScene(`Zamontowane: ${upg.name}! Teraz ta Kamikaze K1 Plus idzie jak rakieta!`);
    }

    checkProgress();
    updateVisualTuning();
    renderShop();
    updateHUD();
    saveState();
  }

  // Sprawdzanie rozdziałów fabuły i osiągnięć
  function checkProgress() {
    // Rozdziały fabuły
    let activeChap = DATA.storyChapters[0];
    for (const ch of DATA.storyChapters) {
      if (state.totalPM >= ch.reqTotal) activeChap = ch;
    }
    if (activeChap.id > state.chapterId) {
      state.chapterId = activeChap.id;
      window.GameAudio.fanfare();
      spawnGoldenBurst(26);
      spawnScreenFireworks(32);
      triggerScreenShake();
      triggerHeroCelebrate();
      showToast(`📖 Odblokowano: ${activeChap.title}!`, 'gold');
      triggerMaciekScene(activeChap.speech);
    }
  }

  // Renderowanie Sklepu
  function renderShop() {
    const filtered = DATA.upgrades.filter((u) => u.tab === currentTab);
    el.shopList.innerHTML = '';

    for (const upg of filtered) {
      const lvl = state.upgrades[upg.id] || 0;
      const info = getBulkPurchaseInfo(upg, buyQty);
      const canAfford = !info.maxed && state.pm >= info.totalCost;

      const card = document.createElement('div');
      card.className = 'upgrade-card ' + (canAfford ? 'can-afford' : 'locked');

      let effectText = '';
      if (upg.type === 'click') effectText = `+${fmt(upg.power)} PM/klik`;
      else if (upg.type === 'passive') effectText = `+${fmt(upg.power)} PM/sek`;
      else if (upg.type === 'tuning_all_mult') effectText = `x${upg.power} wszystko`;
      else if (upg.type === 'tuning_crit') effectText = `+${Math.round(upg.power * 100)}% Krytyk x5`;
      else if (upg.type === 'tuning_drift_time') effectText = `+${upg.power}s Drift`;
      else if (upg.type === 'tuning_passive_mult') effectText = `x${upg.power} pasywnie`;
      else if (upg.type === 'tuning_click_mult') effectText = `x${upg.power} klik`;

      const lvlLabel = upg.maxLevel ? `Poz. ${lvl}/${upg.maxLevel}` : `Poz. ${lvl}`;
      const costLabel = info.maxed ? 'MAX' : `${fmt(info.totalCost)} PM${info.count > 1 ? ` (x${info.count})` : ''}`;

      card.innerHTML = `
        <div class="upg-icon-box">${window.getIconSVG(upg.icon)}</div>
        <div class="upg-body">
          <div class="upg-top">
            <span class="upg-name" title="${upg.name}">${upg.name}</span>
            <span class="upg-lvl">${lvlLabel}</span>
          </div>
          <div class="upg-desc">${upg.desc}</div>
          <div class="upg-bottom">
            <span class="upg-effect">${effectText}</span>
            <span class="upg-cost">${costLabel}</span>
          </div>
        </div>
      `;

      if (!info.maxed) {
        card.addEventListener('click', () => buyUpgrade(upg.id));
      }
      el.shopList.appendChild(card);
    }
  }

  // Renderowanie Osiągnięć
  function renderAchievements() {
    el.achGrid.innerHTML = '';
    let count = 0;
    for (const ach of DATA.achievements) {
      const unlocked = !!state.unlockedAch[ach.id];
      if (unlocked) count++;
      const card = document.createElement('div');
      card.className = 'ach-card' + (unlocked ? ' unlocked' : '');
      card.innerHTML = `
        <div class="ach-icon">${window.getIconSVG(ach.icon)}</div>
        <div class="ach-text">
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
        </div>
      `;
      el.achGrid.appendChild(card);
    }
    el.achCounter.textContent = `${count} / ${DATA.achievements.length}`;
  }

  // Renderowanie Rankingu na żywo
  function getPlayerRankTitle(pm) {
    if (pm >= 30000000) return 'Legenda Tokyo Driftu';
    if (pm >= 3500000) return 'Król AliExpress';
    if (pm >= 250000) return 'Nocny Jeździec';
    if (pm >= 15000) return 'Stały Klient Maka';
    if (pm >= 500) return 'Mistrz Lutownicy';
    return 'Świeżak';
  }

  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveLeaderboardEntry(nick, score) {
    const cleanNick = (nick || 'Gracz Maciek').trim();
    const list = loadLeaderboard();
    const idx = list.findIndex((e) => e.name.toLowerCase() === cleanNick.toLowerCase());
    const entry = {
      name: cleanNick,
      score: Math.floor(score),
      rank: getPlayerRankTitle(score),
      updatedAt: Date.now()
    };
    if (idx >= 0) {
      list[idx].score = Math.max(list[idx].score, entry.score);
      list[idx].rank = getPlayerRankTitle(list[idx].score);
      list[idx].updatedAt = entry.updatedAt;
    } else {
      list.push(entry);
    }
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list));
  }

  function renderRanking() {
    const currentNick = (state.nick || 'Gracz Maciek').trim();
    const saved = loadLeaderboard().filter(
      (e) => e.name.toLowerCase() !== currentNick.toLowerCase()
    );

    const entries = saved.map((e) => ({
      name: e.name,
      rank: e.rank || getPlayerRankTitle(e.score),
      score: e.score,
      avatar: '🛴',
      color: '#0284c7',
      isPlayer: false
    }));

    entries.push({
      name: currentNick,
      rank: getPlayerRankTitle(state.totalPM),
      score: state.totalPM,
      avatar: '⚡',
      color: '#16a34a',
      isPlayer: true
    });

    entries.sort((a, b) => b.score - a.score);
    const playerIdx = entries.findIndex((e) => e.isPlayer);
    const currentPos = playerIdx + 1;

    if (prevRankPos !== null && currentPos < prevRankPos && entries.length > 1) {
      const overtaken = entries[playerIdx + 1];
      if (overtaken) {
        window.GameAudio.fanfare();
        spawnGoldenBurst(14);
        showToast(`🏆 Wyprzedziłeś gracza ${overtaken.name} w rankingu!`, '');
      }
    }
    prevRankPos = currentPos;
    if (currentPos < state.bestRank) {
      state.bestRank = currentPos;
    }

    el.rankingList.innerHTML = '';
    entries.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'rank-row' + (item.isPlayer ? ' is-player' : '');
      row.innerHTML = `
        <div class="rank-pos">#${idx + 1}</div>
        <div class="rank-avatar" style="background:${item.color}22;border-color:${item.color};">${item.avatar}</div>
        <div class="rank-info">
          <div class="rank-name">${escapeHtml(item.name)}</div>
          <div class="rank-title">${item.rank}</div>
        </div>
        <div class="rank-score">${fmt(item.score)} PM</div>
      `;
      el.rankingList.appendChild(row);
    });

    if (entries.length === 1) {
      const hint = document.createElement('div');
      hint.style.cssText = 'font-size:0.72rem;color:var(--text-muted);text-align:center;padding:8px 6px;';
      hint.textContent = 'Zapisz swój wynik (💾) lub wklej kod wyniku znajomego (🔗), aby rywalizować z prawdziwymi graczami!';
      el.rankingList.appendChild(hint);
    }
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Aktualizacja HUD
  function updateHUD() {
    const stats = getStats();
    el.pmDisplay.textContent = fmt(state.pm);
    el.pmPerClick.textContent = `+${fmt(stats.perClick)} PM`;
    el.pmPerSec.textContent = `${fmt(stats.perSec)} PM/s`;
    el.totalMult.textContent = `x${stats.totalMult.toFixed(1)}`;

    // Pasek fabuły
    const chapIdx = DATA.storyChapters.findIndex((c) => c.id === state.chapterId);
    const currentChap = DATA.storyChapters[Math.max(0, chapIdx)];
    const nextChap = DATA.storyChapters[chapIdx + 1];
    el.storyTitle.textContent = currentChap.title;
    if (nextChap) {
      const prevReq = currentChap.reqTotal;
      const pct = Math.min(100, Math.max(0, ((state.totalPM - prevReq) / (nextChap.reqTotal - prevReq)) * 100));
      el.storyBarFill.style.width = pct.toFixed(1) + '%';
      el.storyReq.textContent = `Następny rozdział: ${fmt(nextChap.reqTotal)} PM`;
    } else {
      el.storyBarFill.style.width = '100%';
      el.storyReq.textContent = 'Maksymalny rozdział odblokowany!';
    }

    // Pasek Tokyo Drift
    if (stats.isDrift) {
      const rem = Math.max(0, (driftActiveUntil - Date.now()) / 1000);
      const pct = Math.min(100, (rem / stats.driftDuration) * 100);
      el.driftFill.style.width = pct + '%';
      el.driftPercent.textContent = `${rem.toFixed(1)}s (x3!)`;
      el.driftStatusText.textContent = '⚡ TOKYO DRIFT AKTYWNY (x3)!';
      el.driftWrap.classList.add('drift-active');
      el.stageWrapper.classList.add('tokyo-drift-mode');
    } else {
      el.driftFill.style.width = driftCharge.toFixed(0) + '%';
      el.driftPercent.textContent = `${Math.floor(driftCharge)}%`;
      el.driftStatusText.textContent = stats.isFrenzy
        ? '🍔 ZŁOTY SZAŁ x5 AKTYWNY!'
        : '🔥 PASEK TOKYO DRIFT OVERDRIVE';
      el.driftWrap.classList.remove('drift-active');
      el.stageWrapper.classList.remove('tokyo-drift-mode');
    }

    // Odśwież stan dostępności kart w sklepie bez przebudowy DOM
    const filtered = DATA.upgrades.filter((u) => u.tab === currentTab);
    const cards = el.shopList.children;
    for (let i = 0; i < filtered.length; i++) {
      if (!cards[i]) continue;
      const info = getBulkPurchaseInfo(filtered[i], buyQty);
      const can = !info.maxed && state.pm >= info.totalCost;
      cards[i].classList.toggle('can-afford', can);
      cards[i].classList.toggle('locked', !can);
    }
  }

  // Latające Złote Bonusy 2D (Burger z Maka lub Paczka z AliExpress)
  function spawnGoldenBonus() {
    const isBurger = Math.random() < 0.5;
    const bonus = document.createElement('div');
    bonus.className = 'golden-bonus';
    bonus.title = isBurger ? 'Złoty Burger z Maka! Kliknij!' : 'Złota Paczka z AliExpress! Kliknij!';
    bonus.innerHTML = isBurger
      ? `<svg viewBox="0 0 64 64" width="78" height="78"><circle cx="32" cy="32" r="28" fill="#ffe600" opacity="0.28"/><path d="M12 28 Q32 8 52 28 Z" fill="#ffb300" stroke="#07040f" stroke-width="3"/><rect x="10" y="29" width="44" height="7" rx="3" fill="#39ff14" stroke="#07040f" stroke-width="2"/><rect x="12" y="36" width="40" height="8" rx="3" fill="#6d4c41" stroke="#07040f" stroke-width="2"/><rect x="14" y="44" width="36" height="7" rx="3" fill="#ffb300" stroke="#07040f" stroke-width="3"/></svg>`
      : `<svg viewBox="0 0 64 64" width="78" height="78"><circle cx="32" cy="32" r="28" fill="#00f0ff" opacity="0.25"/><rect x="12" y="14" width="40" height="36" rx="6" fill="#ffe600" stroke="#07040f" stroke-width="3.5"/><line x1="12" y1="28" x2="52" y2="28" stroke="#07040f" stroke-width="3"/><rect x="27" y="14" width="10" height="36" fill="#ff2a85" stroke="#07040f" stroke-width="2"/></svg>`;

    const startY = 90 + Math.random() * (window.innerHeight - 220);
    const fromLeft = Math.random() < 0.5;
    let posX = fromLeft ? -90 : window.innerWidth + 20;
    const speed = fromLeft ? 3.2 : -3.2;

    bonus.style.top = startY + 'px';
    bonus.style.left = posX + 'px';
    document.body.appendChild(bonus);

    let alive = true;
    const anim = setInterval(() => {
      if (!alive) return;
      posX += speed;
      bonus.style.left = posX + 'px';
      if ((fromLeft && posX > window.innerWidth + 100) || (!fromLeft && posX < -110)) {
        alive = false;
        clearInterval(anim);
        bonus.remove();
      }
    }, 16);

    bonus.addEventListener('click', () => {
      if (!alive) return;
      alive = false;
      clearInterval(anim);
      bonus.remove();

      state.goldenCaught += 1;
      window.GameAudio.golden();

      const stats = getStats();
      if (isBurger) {
        frenzyActiveUntil = Date.now() + 15000;
        showToast('🍔 ZŁOTY BURGER Z MAKA! Szał x5 na 15 sekund!', 'gold');
        triggerMaciekScene('Złoty Burger złapany! Lecimy pięć razy szybciej!');
      } else {
        const reward = Math.max(150, stats.perSec * 25 + stats.perClick * 40);
        state.pm += reward;
        state.totalPM += reward;
        showToast(`📦 ZŁOTA PACZKA Z ALIEXPRESS! +${fmt(reward)} PM!`, 'gold');
        triggerMaciekScene('Złota paczka z AliExpress dotarła! Mnóstwo darmowych punktów!');
      }
      checkProgress();
      updateHUD();
    });
  }

  // Wycinanie tła ze zdjęcia Maćka filtrem Canvas
  function removePhotoBackground() {
    const img = el.maciekPhoto;
    if (!img || img.style.display === 'none') {
      showToast('⚠️ Zdjęcie Maćka nie jest załadowane.', 'pink');
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const w = img.naturalWidth || 300;
      const h = img.naturalHeight || 360;
      canvas.width = w;
      canvas.height = h;
      const c = canvas.getContext('2d');
      c.drawImage(img, 0, 0, w, h);

      const imgData = c.getImageData(0, 0, w, h);
      const d = imgData.data;

      // Próbkuj kolor tła z 4 rogów zdjęcia
      const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
      let avgR = 0, avgG = 0, avgB = 0;
      corners.forEach((idx) => {
        avgR += d[idx];
        avgG += d[idx + 1];
        avgB += d[idx + 2];
      });
      avgR /= 4;
      avgG /= 4;
      avgB /= 4;

      const threshold = 58;
      for (let i = 0; i < d.length; i += 4) {
        const dr = d[i] - avgR;
        const dg = d[i + 1] - avgG;
        const db = d[i + 2] - avgB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);
        if (dist < threshold) {
          d[i + 3] = 0;
        } else if (dist < threshold + 20) {
          d[i + 3] = Math.round(((dist - threshold) / 20) * 255);
        }
      }

      c.putImageData(imgData, 0, 0);
      img.src = canvas.toDataURL('image/png');
      img.classList.add('cutout-mode');
      state.cutoutApplied = true;
      showToast('✂️ Wycięto tło ze zdjęcia Maćka!', '');
    } catch {
      // Fallback dla trybu file:// bez CORS
      img.classList.toggle('cutout-mode');
      showToast('✂️ Zastosowano komiksowe wycięcie konturu Maćka!', '');
    }
  }

  // Inicjalizacja przycisków i zdarzeń
  function bindEvents() {
    el.stageWrapper.addEventListener('click', handleStageClick);

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentTab = btn.dataset.tab;
        renderShop();
        updateHUD();
      });
    });

    document.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.qty-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        buyQty = btn.dataset.qty === 'max' ? 'max' : Number(btn.dataset.qty);
        renderShop();
        updateHUD();
      });
    });

    el.btnTalk.addEventListener('click', (e) => {
      e.stopPropagation();
      state.talkCount += 1;
      const quote = DATA.randomQuotes[Math.floor(Math.random() * DATA.randomQuotes.length)];
      triggerMaciekScene(quote);
      checkProgress();
    });

    el.btnCutout.addEventListener('click', (e) => {
      e.stopPropagation();
      removePhotoBackground();
    });

    el.btnVoice.addEventListener('click', () => {
      state.voiceOn = !state.voiceOn;
      window.GameAudio.setVoice(state.voiceOn);
      el.btnVoice.textContent = state.voiceOn ? '🗣️' : '🔇';
      el.btnVoice.classList.toggle('active', state.voiceOn);
      saveState();
    });

    el.btnSound.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      window.GameAudio.setSound(state.soundOn);
      el.btnSound.textContent = state.soundOn ? '🔊' : '🔇';
      el.btnSound.classList.toggle('active', state.soundOn);
      saveState();
    });

    el.btnReset.addEventListener('click', () => {
      if (confirm('Czy na pewno chcesz zresetować cały postęp w Maciek Clicker?')) {
        localStorage.removeItem(SAVE_KEY);
        location.reload();
      }
    });

    if (el.btnResetUpgrades) {
      el.btnResetUpgrades.addEventListener('click', () => {
        if (confirm('Zresetować wszystkie kupione ulepszenia? (Punkty, fabuła i osiągnięcia zostaną)')) {
          state.upgrades = {};
          el.scooterWrap.classList.remove('rgb-underglow');
          updateVisualTuning();
          renderShop();
          updateHUD();
          saveState();
          spawnScreenFireworks(18);
          showToast('🔄 Wszystkie ulepszenia zostały zresetowane!', 'gold');
        }
      });
    }

    function setDrawer(target) {
      const shopOpen = target === 'shop' && !el.drawerShop.classList.contains('open');
      const rankOpen = target === 'ranking' && !el.drawerRanking.classList.contains('open');
      el.drawerShop.classList.toggle('open', shopOpen);
      el.drawerRanking.classList.toggle('open', rankOpen);
      if (el.btnOpenShop) el.btnOpenShop.classList.toggle('active', shopOpen);
      if (el.btnOpenRanking) el.btnOpenRanking.classList.toggle('active', rankOpen);
    }

    if (el.btnOpenShop) el.btnOpenShop.addEventListener('click', () => setDrawer('shop'));
    if (el.btnOpenRanking) el.btnOpenRanking.addEventListener('click', () => setDrawer('ranking'));
    if (el.btnCloseShop) el.btnCloseShop.addEventListener('click', () => {
      el.drawerShop.classList.remove('open');
      if (el.btnOpenShop) el.btnOpenShop.classList.remove('active');
    });
    if (el.btnCloseRanking) el.btnCloseRanking.addEventListener('click', () => {
      el.drawerRanking.classList.remove('open');
      if (el.btnOpenRanking) el.btnOpenRanking.classList.remove('active');
    });

    el.nickInput.value = state.nick || 'Gracz Maciek';
    el.nickInput.addEventListener('input', () => {
      state.nick = el.nickInput.value.trim() || 'Gracz Maciek';
      renderRanking();
      saveState();
    });

    if (el.btnSaveProfile) {
      el.btnSaveProfile.addEventListener('click', () => {
        saveLeaderboardEntry(state.nick, state.totalPM);
        renderRanking();
        spawnGoldenBurst(8);
        showToast(`💾 Zapisano wynik gracza ${state.nick} w rankingu!`, '');
      });
    }

    if (el.btnShareScore) {
      el.btnShareScore.addEventListener('click', () => {
        const myCode = btoa(unescape(encodeURIComponent(JSON.stringify({
          n: state.nick || 'Gracz Maciek',
          s: Math.floor(state.totalPM)
        }))));
        const input = prompt(
          `Twój kod wyniku (skopiuj i wyślij znajomemu):\n${myCode}\n\nLub wklej tutaj kod wyniku znajomego, aby dodać go do rankingu:`
        );
        if (input && input.trim() && input.trim() !== myCode) {
          try {
            const data = JSON.parse(decodeURIComponent(escape(atob(input.trim()))));
            if (data && typeof data.n === 'string' && typeof data.s === 'number') {
              saveLeaderboardEntry(data.n, data.s);
              renderRanking();
              showToast(`🔗 Dodano gracza ${data.n} (${fmt(data.s)} PM) do rankingu!`, 'gold');
            }
          } catch {
            showToast('⚠️ Nieprawidłowy kod wyniku.', 'pink');
          }
        }
      });
    }
  }

  // Pętla gry (100ms tick + 1s ranking tick)
  function startLoops() {
    // 10 razy na sekundę: pasywne PM + opadanie paska driftu
    setInterval(() => {
      const stats = getStats();
      const gain = stats.perSec / 10;
      if (gain > 0) {
        state.pm += gain;
        state.totalPM += gain;
      }

      if (!stats.isDrift && driftCharge > 0 && Date.now() - lastClickTime > 1200) {
        driftCharge = Math.max(0, driftCharge - 1.4);
      }

      checkProgress();
      updateHUD();
    }, 100);

    // Co 2 sekundy: odśwież ranking i zapisz wynik aktualnego gracza
    setInterval(() => {
      saveLeaderboardEntry(state.nick, state.totalPM);
      renderRanking();
    }, 2000);

    // Co 5 sekund: autozapis
    setInterval(saveState, 5000);

    // Co 40 sekund: przelatujący Złoty Bonus
    setInterval(spawnGoldenBonus, 40000);

    // Co 55 sekund: losowa zaczepka Maćka, jeśli nic nie mówi
    setInterval(() => {
      if (!el.speechBubble.classList.contains('visible')) {
        const q = DATA.randomQuotes[Math.floor(Math.random() * DATA.randomQuotes.length)];
        triggerMaciekScene(q);
      }
    }, 55000);
  }

  // Start gry
  function init() {
    window.GameAudio.setSound(state.soundOn);
    window.GameAudio.setVoice(state.voiceOn);
    el.btnVoice.textContent = state.voiceOn ? '🗣️' : '🔇';
    el.btnVoice.classList.toggle('active', state.voiceOn);
    el.btnSound.textContent = state.soundOn ? '🔊' : '🔇';
    el.btnSound.classList.toggle('active', state.soundOn);

    initBackgroundParticles();

    if ((state.upgrades.rgb_deck || 0) > 0) {
      el.scooterWrap.classList.add('rgb-underglow');
    }

    bindEvents();
    updateVisualTuning();
    renderShop();
    renderRanking();
    updateHUD();
    startLoops();

    // Co 24 sekundy: ekipa podjeżdża i gada coś innego na dłuższą chwilę
    setInterval(triggerGangVisit, 24000);
    setTimeout(triggerGangVisit, 6000);

    // Scenka powitalna po starcie
    setTimeout(() => {
      const chap = DATA.storyChapters.find((c) => c.id === state.chapterId) || DATA.storyChapters[0];
      triggerMaciekScene(chap.speech);
    }, 650);
  }

  init();
})();
