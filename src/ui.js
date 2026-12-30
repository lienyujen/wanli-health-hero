// 萬里國小「防疫小尖兵」互動闖關前端介面（平板友善 + 音效 + 語音朗讀 + QR Code + 雙排行榜 + 獎狀 + 老師後台）

export function renderHtml(startAdmin = false) {
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>萬里國小｜防疫小尖兵 互動大闖關</title>
  <meta name="description" content="萬里國小全年級適用的防疫小尖兵平板互動闖關網站，包含快問快答、抓病毒小遊戲、防疫步驟排排樂與即時排行榜！" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"></script>
  <style>
    :root {
      --bg-top: #dff6ff;
      --bg-bottom: #e8fdf2;
      --card: #ffffff;
      --ink: #1e293b;
      --muted: #64748b;
      --primary: #0ea5e9;
      --primary-dark: #0284c7;
      --mint: #10b981;
      --mint-dark: #059669;
      --sun: #f59e0b;
      --sun-dark: #d97706;
      --coral: #f43f5e;
      --coral-dark: #e11d48;
      --violet: #8b5cf6;
      --radius: 24px;
      --shadow: 0 12px 30px rgba(14, 165, 233, 0.14);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0;
      padding: 0;
      font-family: 'Noto Sans TC', system-ui, -apple-system, sans-serif;
      color: var(--ink);
      background: linear-gradient(160deg, var(--bg-top) 0%, #f0f9ff 45%, var(--bg-bottom) 100%);
      min-height: 100vh;
    }

    body { padding-bottom: 48px; }

    /* Top Bar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(12px);
      border-bottom: 2px solid #e0f2fe;
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      user-select: none;
    }
    .brand-badge {
      width: 44px;
      height: 44px;
      border-radius: 14px;
      background: linear-gradient(135deg, #38bdf8, #10b981);
      display: grid;
      place-items: center;
      font-size: 24px;
      box-shadow: 0 4px 12px rgba(16,185,129,0.28);
    }
    .brand-title { font-weight: 900; font-size: 18px; line-height: 1.1; color: #0f172a; }
    .brand-sub { font-size: 12px; color: var(--muted); font-weight: 700; }

    .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .icon-btn {
      border: 2px solid #cbd5e1;
      background: #fff;
      color: var(--ink);
      border-radius: 999px;
      padding: 7px 14px;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform .12s ease, background .15s ease;
    }
    .icon-btn:active { transform: scale(0.95); }
    .icon-btn.active { background: #e0f2fe; border-color: var(--primary); color: var(--primary-dark); }

    /* Container & Card */
    .container { max-width: 900px; margin: 0 auto; padding: 20px 16px; }
    .card {
      background: var(--card);
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow);
      border: 3px solid #e0f2fe;
    }
    .hidden { display: none !important; }

    /* Buttons */
    .btn {
      border: none;
      border-radius: 18px;
      padding: 15px 24px;
      font-size: 18px;
      font-weight: 900;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: inherit;
      transition: transform .1s ease, filter .15s ease;
      user-select: none;
    }
    .btn:active { transform: translateY(3px); }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-primary {
      background: linear-gradient(180deg, #38bdf8, #0ea5e9);
      color: #fff;
      box-shadow: 0 5px 0 var(--primary-dark);
    }
    .btn-mint {
      background: linear-gradient(180deg, #34d399, #10b981);
      color: #fff;
      box-shadow: 0 5px 0 var(--mint-dark);
    }
    .btn-sun {
      background: linear-gradient(180deg, #fbbf24, #f59e0b);
      color: #fff;
      box-shadow: 0 5px 0 var(--sun-dark);
    }
    .btn-coral {
      background: linear-gradient(180deg, #fb7185, #f43f5e);
      color: #fff;
      box-shadow: 0 5px 0 var(--coral-dark);
    }
    .btn-outline {
      background: #fff;
      color: var(--ink);
      border: 2.5px solid #cbd5e1;
      box-shadow: 0 4px 0 #cbd5e1;
    }
    .btn-block { width: 100%; }

    /* Hero */
    .hero { text-align: center; margin-bottom: 18px; }
    .hero-pill {
      display: inline-block;
      background: #fef3c7;
      color: #b45309;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 10px;
    }
    .hero h1 { margin: 0 0 8px; font-size: clamp(28px, 5vw, 40px); font-weight: 900; color: #0369a1; }
    .hero p { margin: 0; color: var(--muted); font-size: 16px; font-weight: 700; }

    /* Forms */
    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
      margin-top: 16px;
    }
    .field label {
      display: block;
      font-size: 14px;
      font-weight: 800;
      color: #334155;
      margin-bottom: 6px;
    }
    .field input, .field select, .field textarea {
      width: 100%;
      padding: 13px 15px;
      border-radius: 14px;
      border: 2.5px solid #cbd5e1;
      font-size: 17px;
      font-weight: 700;
      font-family: inherit;
      background: #f8fafc;
      color: var(--ink);
      outline: none;
    }
    .field input:focus, .field select:focus, .field textarea:focus {
      border-color: var(--primary);
      background: #fff;
    }

    /* Grade & Avatar selectors */
    .grade-pills {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 6px;
    }
    .grade-pill {
      border: 3px solid #e2e8f0;
      background: #f8fafc;
      border-radius: 18px;
      padding: 12px 8px;
      text-align: center;
      cursor: pointer;
      font-weight: 900;
      transition: all .15s ease;
    }
    .grade-pill span { display: block; font-size: 12px; color: var(--muted); font-weight: 700; margin-top: 3px; }
    .grade-pill.selected {
      border-color: var(--primary);
      background: #e0f2fe;
      color: #0369a1;
      transform: translateY(-2px);
      box-shadow: 0 6px 14px rgba(14,165,233,0.18);
    }

    .avatar-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-top: 8px;
    }
    .avatar-card {
      border: 3px solid #e2e8f0;
      background: #f8fafc;
      border-radius: 18px;
      padding: 10px 6px;
      text-align: center;
      cursor: pointer;
      transition: all .15s ease;
    }
    .avatar-card .emoji { font-size: 32px; display: block; margin-bottom: 4px; }
    .avatar-card .name { font-size: 12px; font-weight: 800; color: #334155; }
    .avatar-card.selected {
      border-color: var(--mint);
      background: #ecfdf5;
      transform: scale(1.03);
      box-shadow: 0 6px 14px rgba(16,185,129,0.2);
    }

    .stage-preview {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin: 18px 0;
    }
    .stage-chip {
      background: #f0f9ff;
      border: 2px dashed #bae6fd;
      border-radius: 16px;
      padding: 10px;
      text-align: center;
      font-size: 13px;
      font-weight: 800;
      color: #0369a1;
    }
    .stage-chip b { display: block; font-size: 20px; margin-bottom: 2px; }

    /* Game HUD */
    .hud {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      border-radius: 18px;
      padding: 10px 14px;
      margin-bottom: 16px;
      font-weight: 900;
    }
    .hud-group { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 900;
    }
    .pill-blue { background: #e0f2fe; color: #0369a1; }
    .pill-amber { background: #fef3c7; color: #b45309; }
    .pill-rose { background: #ffe4e6; color: #be123c; }
    .pill-mint { background: #d1fae5; color: #047857; }

    .progress-bar {
      width: 100%;
      height: 12px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
      margin-bottom: 16px;
    }
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #38bdf8, #10b981);
      border-radius: 999px;
      transition: width .3s ease;
    }

    /* Quiz Stage */
    .q-category {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #ede9fe;
      color: #6d28d9;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 12px;
    }
    .q-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }
    .q-text { font-size: clamp(20px, 3.2vw, 26px); font-weight: 900; line-height: 1.45; margin: 0; }
    .speak-btn {
      flex-shrink: 0;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      border: 2.5px solid #38bdf8;
      background: #e0f2fe;
      font-size: 24px;
      cursor: pointer;
    }
    .speak-btn:active { transform: scale(0.93); }

    .options-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }
    .opt-btn {
      width: 100%;
      text-align: left;
      padding: 16px 20px;
      border-radius: 18px;
      border: 3px solid #cbd5e1;
      background: #fff;
      font-size: 19px;
      font-weight: 800;
      font-family: inherit;
      color: var(--ink);
      cursor: pointer;
      box-shadow: 0 4px 0 #cbd5e1;
      transition: all .12s ease;
    }
    .opt-btn:hover:not(:disabled) { border-color: var(--primary); background: #f0f9ff; }
    .opt-btn:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 #cbd5e1; }
    .opt-btn.correct { border-color: var(--mint); background: #d1fae5; color: #065f46; box-shadow: 0 4px 0 var(--mint-dark); }
    .opt-btn.wrong { border-color: var(--coral); background: #ffe4e6; color: #9f1239; box-shadow: 0 4px 0 var(--coral-dark); }

    .feedback-box {
      margin-top: 16px;
      border-radius: 18px;
      padding: 16px;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.5;
    }
    .feedback-box.ok { background: #ecfdf5; border: 2.5px solid #6ee7b7; color: #065f46; }
    .feedback-box.err { background: #fff1f2; border: 2.5px solid #fda4af; color: #9f1239; }
    .feedback-box strong { display: block; font-size: 18px; margin-bottom: 4px; }

    /* Stage 2: Virus Whack Grid */
    .virus-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-top: 14px;
    }
    .virus-hole {
      aspect-ratio: 1 / 1;
      border-radius: 22px;
      background: #e0f2fe;
      border: 3px solid #bae6fd;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
      position: relative;
      overflow: hidden;
      transition: transform .08s ease, background .12s ease;
    }
    .virus-hole:active { transform: scale(0.93); }
    .virus-hole.bad {
      background: #ffe4e6;
      border-color: #fb7185;
      animation: popIn .18s ease;
    }
    .virus-hole.good {
      background: #dcfce7;
      border-color: #4ade80;
      animation: popIn .18s ease;
    }
    .virus-hole .v-emoji { font-size: clamp(36px, 7vw, 54px); line-height: 1; }
    .virus-hole .v-label { font-size: 12px; font-weight: 900; margin-top: 4px; color: #334155; }
    .float-pop {
      position: absolute;
      font-size: 20px;
      font-weight: 900;
      pointer-events: none;
      animation: floatUp .55s ease forwards;
    }
    @keyframes popIn { 0% { transform: scale(0.6); } 100% { transform: scale(1); } }
    @keyframes floatUp { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-34px); } }

    /* Stage 3: Sorting Game */
    .sort-slots {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      min-height: 68px;
      padding: 14px;
      border-radius: 18px;
      background: #f0f9ff;
      border: 3px dashed #7dd3fc;
      margin-bottom: 14px;
    }
    .sort-pool {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 16px;
    }
    .sort-chip {
      padding: 12px 16px;
      border-radius: 16px;
      border: 3px solid #cbd5e1;
      background: #fff;
      font-size: 16px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 4px 0 #cbd5e1;
      font-family: inherit;
      color: var(--ink);
    }
    .sort-chip.placed {
      border-color: var(--primary);
      background: #e0f2fe;
      color: #0369a1;
      box-shadow: 0 4px 0 var(--primary-dark);
    }
    .sort-chip .num {
      display: inline-grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 999px;
      background: var(--primary);
      color: #fff;
      font-size: 13px;
      margin-right: 6px;
    }

    /* Result & Certificate */
    .result-banner {
      text-align: center;
      padding: 20px;
      border-radius: 22px;
      background: linear-gradient(135deg, #fef3c7, #e0f2fe);
      margin-bottom: 18px;
    }
    .result-score { font-size: 52px; font-weight: 900; color: #0369a1; line-height: 1; margin: 8px 0; }
    .score-breakdown {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin: 16px 0;
    }
    .bd-box {
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      border-radius: 16px;
      padding: 12px;
      text-align: center;
      font-size: 13px;
      font-weight: 800;
      color: var(--muted);
    }
    .bd-box b { display: block; font-size: 24px; color: var(--ink); margin-top: 2px; }
    .cert-wrap { text-align: center; margin: 16px 0; }
    #certCanvas { max-width: 100%; height: auto; border-radius: 16px; border: 3px solid #fde68a; box-shadow: 0 8px 20px rgba(0,0,0,0.08); }

    /* Leaderboard */
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
    .tab-btn {
      padding: 9px 16px;
      border-radius: 999px;
      border: 2px solid #cbd5e1;
      background: #fff;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
    }
    .tab-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }

    .lb-table { width: 100%; border-collapse: collapse; font-size: 15px; }
    .lb-table th, .lb-table td { padding: 11px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; }
    .lb-table th { font-size: 13px; color: var(--muted); font-weight: 800; }
    .lb-rank { font-weight: 900; font-size: 17px; width: 48px; text-align: center; }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      display: grid;
      place-items: center;
      z-index: 100;
      padding: 16px;
    }
    .modal-box {
      background: #fff;
      border-radius: 26px;
      padding: 24px;
      max-width: 440px;
      width: 100%;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0,0,0,0.25);
    }
    .qr-img-box {
      display: inline-block;
      padding: 14px;
      background: #fff;
      border: 4px solid #e0f2fe;
      border-radius: 20px;
      margin: 12px 0;
    }

    /* Confetti canvas */
    #confettiCanvas {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 90;
    }

    /* Admin stat cards */
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }
    .stat-box {
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      border-radius: 18px;
      padding: 14px;
      text-align: center;
    }
    .stat-box .s-label { font-size: 13px; color: var(--muted); font-weight: 800; }
    .stat-box .s-val { font-size: 28px; font-weight: 900; color: var(--primary-dark); margin-top: 4px; }

    @media (max-width: 640px) {
      .card { padding: 18px 14px; }
      .avatar-grid { grid-template-columns: repeat(2, 1fr); }
      .grade-pills { grid-template-columns: 1fr; }
      .stage-preview { grid-template-columns: 1fr; }
      .score-breakdown { grid-template-columns: 1fr; }
      .virus-grid { grid-template-columns: repeat(3, 1fr); gap: 8px; }
      .lb-table { font-size: 13px; }
    }
  </style>
</head>
<body>
  <canvas id="confettiCanvas"></canvas>

  <header class="topbar">
    <div class="brand" id="homeBrand">
      <div class="brand-badge">🛡️</div>
      <div>
        <div class="brand-title">萬里國小｜防疫小尖兵</div>
        <div class="brand-sub">平板互動大闖關</div>
      </div>
    </div>
    <div class="top-actions">
      <a class="icon-btn" style="background:linear-gradient(135deg,#f43f5e,#f59e0b);color:#fff;border-color:transparent;text-decoration:none;" href="/live">⚡ 10人即時PK</a>
      <button class="icon-btn" id="btnSound" title="開關音效">🔊 音效開</button>
      <button class="icon-btn" id="btnQrModal">📱 QR Code</button>
      <button class="icon-btn" id="btnLeaderboard">🏆 排行榜</button>
      <button class="icon-btn" id="btnAdmin">👩‍🏫 老師專區</button>
    </div>
  </header>

  <main class="container">
    <!-- 1. 首頁登入 -->
    <section id="viewHome" class="card">
      <div class="hero">
        <div class="hero-pill">衛生福利部國健署 × 疾管署 校園防疫教材</div>
        <h1>一起成為防疫小尖兵！</h1>
        <p>選好年段、班級、角色，挑戰三道超好玩關卡，幫全班衝上榮譽榜！</p>
      </div>

      <div style="background:linear-gradient(135deg,#0f172a,#312e81);color:#fff;border-radius:20px;padding:16px 18px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;border:3px solid #fbbf24;box-shadow:0 8px 24px rgba(15,23,42,0.22);">
        <div>
          <div style="font-size:12px;font-weight:900;color:#fbbf24;">🔥 全新刺激對戰模式</div>
          <div style="font-size:20px;font-weight:900;margin:2px 0;">⚡ 10 人即時連線 PK 搶答戰</div>
          <div style="font-size:13px;color:#cbd5e1;font-weight:700;">老師選題控場按「下一題」，學生同步搶答看即時排行榜！</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="/live" class="btn btn-sun" style="padding:11px 18px;font-size:16px;text-decoration:none;">🎮 學生加入 PK</a>
          <a href="/live-host" class="btn btn-outline" style="padding:11px 16px;font-size:15px;text-decoration:none;">👩‍🏫 老師開房控場</a>
        </div>
      </div>

      <div class="stage-preview">
        <div class="stage-chip"><b>🧠 關卡 1</b>防疫快問快答（含語音）</div>
        <div class="stage-chip"><b>🦠 關卡 2</b>抓病毒／防蚊大作戰</div>
        <div class="stage-chip"><b>🧩 關卡 3</b>防疫步驟排排樂</div>
      </div>

      <div class="field">
        <label>1. 選擇你的年段</label>
        <div class="grade-pills" id="gradePills">
          <div class="grade-pill" data-grade="low">🌱 低年級<span>1～2 年級</span></div>
          <div class="grade-pill selected" data-grade="mid">🚀 中年級<span>3～4 年級</span></div>
          <div class="grade-pill" data-grade="high">👑 高年級<span>5～6 年級</span></div>
        </div>
      </div>

      <div class="form-grid">
        <div class="field">
          <label for="classSelect">2. 選擇班級</label>
          <select id="classSelect"></select>
        </div>
        <div class="field">
          <label for="studentName">3. 輸入姓名</label>
          <input id="studentName" type="text" maxlength="16" placeholder="例如：王小明" autocomplete="off" />
        </div>
      </div>

      <div class="field" style="margin-top: 14px;">
        <label>4. 選擇你的防疫小尖兵角色</label>
        <div class="avatar-grid" id="avatarGrid"></div>
      </div>

      <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-mint btn-block" id="btnStartGame">🎮 開始闖關挑戰！</button>
      </div>
      <p id="homeError" style="color: var(--coral-dark); font-weight: 800; text-align: center; margin: 10px 0 0;"></p>
    </section>

    <!-- 2. 關卡 1：快問快答 -->
    <section id="viewQuiz" class="card hidden">
      <div class="hud">
        <div class="hud-group">
          <span class="pill pill-blue" id="quizStageLabel">關卡 1/3</span>
          <span class="pill pill-amber">⭐ <span id="quizScore">0</span> 分</span>
          <span class="pill pill-mint" id="comboPill">🔥 連勝 <span id="comboCount">0</span></span>
        </div>
        <div class="hud-group">
          <span class="pill pill-rose" id="heartsText">❤️❤️❤️</span>
        </div>
      </div>
      <div class="progress-bar"><div class="progress-fill" id="quizProgress" style="width: 0%"></div></div>
      <div class="q-category" id="qCategory">洗手習慣</div>
      <div class="q-row">
        <h2 class="q-text" id="qText">題目載入中...</h2>
        <button class="speak-btn" id="btnSpeak" title="語音朗讀題目">🗣️</button>
      </div>
      <div class="options-grid" id="optionsGrid"></div>
      <div id="feedbackBox" class="feedback-box hidden"></div>
      <div style="margin-top: 16px; text-align: right;">
        <button class="btn btn-primary hidden" id="btnNextQ">下一題 ➡️</button>
      </div>
    </section>

    <!-- 3. 關卡 2：抓病毒小遊戲 -->
    <section id="viewVirus" class="card hidden">
      <div class="hud">
        <div class="hud-group">
          <span class="pill pill-blue">關卡 2/3｜抓壞病毒大作戰</span>
          <span class="pill pill-amber">⭐ <span id="virusScore">0</span> 分</span>
        </div>
        <div class="hud-group">
          <span class="pill pill-rose">⏱️ <span id="virusTime">20</span> 秒</span>
        </div>
      </div>
      <div style="background: #f0f9ff; border-radius: 16px; padding: 12px 16px; font-weight: 800; color: #0369a1; text-align: center;">
        快點拍掉 <b>🦠病毒 / 🦟病媒蚊 / 💧積水 / 🤧飛沫</b>（+20分）！<br/>
        千萬不要點到 <b>🧼肥皂 / 😷口罩 / 🥦青菜 / 🥛牛奶 / 🍎水果</b>（-10分）！
      </div>
      <div id="virusIntro" style="text-align: center; margin: 22px 0;">
        <button class="btn btn-sun" id="btnStartVirus">⚡ 準備好了！開始 20 秒挑戰</button>
      </div>
      <div class="virus-grid hidden" id="virusGrid"></div>
    </section>

    <!-- 4. 關卡 3：防疫步驟排排樂 -->
    <section id="viewSort" class="card hidden">
      <div class="hud">
        <div class="hud-group">
          <span class="pill pill-blue">關卡 3/3｜防疫步驟排排樂</span>
          <span class="pill pill-amber">目前總分：<span id="sortRunningScore">0</span></span>
        </div>
      </div>
      <h2 id="sortTitle" style="margin: 0 0 6px; font-size: 24px; font-weight: 900; color: #0369a1;"></h2>
      <p id="sortHint" style="margin: 0 0 14px; color: var(--muted); font-weight: 700;"></p>
      <div style="font-size: 13px; font-weight: 800; color: #334155; margin-bottom: 6px;">你的排序（點選可退回重排）：</div>
      <div class="sort-slots" id="sortSlots"></div>
      <div style="font-size: 13px; font-weight: 800; color: #334155; margin-bottom: 6px;">請依正確順序點選以下卡片：</div>
      <div class="sort-pool" id="sortPool"></div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button class="btn btn-outline" id="btnClearSort">🔄 全部重排</button>
        <button class="btn btn-mint" id="btnCheckSort">✅ 送出答案，完成闖關！</button>
      </div>
      <div id="sortFeedback" class="feedback-box hidden"></div>
    </section>

    <!-- 5. 結算與電子獎狀 -->
    <section id="viewResult" class="card hidden">
      <div class="result-banner">
        <div style="font-size: 48px;" id="resAvatar">🎉</div>
        <h2 id="resTitle" style="margin: 4px 0; font-size: 28px; font-weight: 900; color: #0f172a;">恭喜通關！</h2>
        <div class="result-score"><span id="resTotal">0</span> 分</div>
        <div id="resRankText" style="font-weight: 800; color: #0369a1; font-size: 16px;">成績已存入萬里國小排行榜！</div>
      </div>

      <div class="score-breakdown">
        <div class="bd-box">🧠 問答得分<b id="resQuiz">0</b></div>
        <div class="bd-box">🦠 抓病毒得分<b id="resVirus">0</b></div>
        <div class="bd-box">🧩 排序得分<b id="resSort">0</b></div>
      </div>

      <div class="cert-wrap">
        <canvas id="certCanvas" width="900" height="580"></canvas>
        <div style="margin-top: 12px; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
          <button class="btn btn-sun" id="btnDownloadCert">🏅 下載電子獎狀</button>
          <button class="btn btn-primary" id="btnGoLb">🏆 看即時排行榜</button>
          <button class="btn btn-outline" id="btnPlayAgain">🔁 再玩一次</button>
        </div>
      </div>
    </section>

    <!-- 6. 雙軌排行榜 -->
    <section id="viewLeaderboard" class="card hidden">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
        <h2 style="margin: 0; font-size: 26px; font-weight: 900; color: #0369a1;">🏆 萬里國小即時排行榜</h2>
        <button class="btn btn-outline" style="padding: 9px 16px; font-size: 15px;" id="btnLbRefresh">🔄 重新整理</button>
      </div>
      <div class="tabs" id="lbModeTabs">
        <button class="tab-btn active" data-mode="individual">👑 個人防疫王</button>
        <button class="tab-btn" data-mode="classes">🏫 班級榮譽榜</button>
      </div>
      <div class="tabs" id="lbGradeTabs">
        <button class="tab-btn active" data-grade="all">全校總榜</button>
        <button class="tab-btn" data-grade="low">低年級</button>
        <button class="tab-btn" data-grade="mid">中年級</button>
        <button class="tab-btn" data-grade="high">高年級</button>
      </div>
      <div style="overflow-x: auto;">
        <table class="lb-table" id="lbTable"></table>
      </div>
      <p id="lbEmpty" class="hidden" style="text-align: center; color: var(--muted); font-weight: 800; padding: 28px 0;">
        目前還沒有挑戰紀錄，快當第一個上榜的防疫小尖兵吧！
      </p>
      <div style="margin-top: 16px;">
        <button class="btn btn-primary" id="btnLbBack">⬅️ 返回首頁</button>
      </div>
    </section>

    <!-- 7. 老師專區 -->
    <section id="viewAdmin" class="card hidden">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
        <h2 style="margin: 0; font-size: 26px; font-weight: 900; color: #0369a1;">👩‍🏫 老師管理專區</h2>
        <button class="btn btn-outline" style="padding: 9px 16px; font-size: 15px;" id="btnAdminBack">⬅️ 返回首頁</button>
      </div>

      <!-- QR Code 投影區塊（免登入即可投影！） -->
      <div style="background: #f0f9ff; border: 2px solid #bae6fd; border-radius: 20px; padding: 18px; margin-bottom: 18px; text-align: center;">
        <h3 style="margin: 0 0 8px; color: #0369a1;">📱 大螢幕投影用 QR Code</h3>
        <div class="tabs" style="justify-content: center;" id="adminQrTabs">
          <button class="tab-btn active" data-qr="all">全校通用</button>
          <button class="tab-btn" data-qr="low">低年級專屬</button>
          <button class="tab-btn" data-qr="mid">中年級專屬</button>
          <button class="tab-btn" data-qr="high">高年級專屬</button>
        </div>
        <div class="qr-img-box" id="adminQrBox"></div>
        <div id="adminQrUrl" style="font-size: 13px; color: var(--muted); word-break: break-all; font-weight: 700;"></div>
      </div>

      <!-- 需密碼登入的後台數據 -->
      <div id="adminLoginBox" style="background: #fffbeb; border: 2px solid #fde68a; border-radius: 20px; padding: 18px;">
        <h3 style="margin: 0 0 10px; color: #b45309;">🔒 進階管理（查看全名、匯出 CSV、加題目、重置）</h3>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <input id="adminPinInput" type="password" placeholder="請輸入老師管理密碼" style="flex: 1; min-width: 200px; padding: 12px 14px; border-radius: 14px; border: 2px solid #cbd5e1; font-size: 16px;" />
          <button class="btn btn-sun" id="btnAdminLogin">解鎖管理面板</button>
        </div>
        <p id="adminLoginErr" style="color: var(--coral-dark); font-weight: 800; margin: 8px 0 0;"></p>
      </div>

      <div id="adminDashboard" class="hidden" style="margin-top: 18px;">
        <div class="stat-grid" id="adminStatGrid"></div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 18px;">
          <button class="btn btn-mint" id="btnExportCsv">📥 匯出成績 CSV（Excel）</button>
          <button class="btn btn-outline" id="btnRefreshAdmin">🔄 重新整理戰況</button>
          <button class="btn btn-coral" id="btnResetScores">🗑️ 清空所有成績</button>
        </div>

        <h3 style="margin: 14px 0 8px;">📊 學生最容易答錯的題目</h3>
        <div style="overflow-x: auto; margin-bottom: 20px;">
          <table class="lb-table" id="missedTable"></table>
        </div>

        <h3 style="margin: 14px 0 8px;">➕ 線上新增自訂題目（立刻存入資料庫）</h3>
        <div class="form-grid" style="background: #f8fafc; padding: 16px; border-radius: 18px; border: 2px solid #e2e8f0;">
          <div class="field">
            <label>適用年段</label>
            <select id="cqGrade">
              <option value="all">全年級通用</option>
              <option value="low">低年級</option>
              <option value="mid">中年級</option>
              <option value="high">高年級</option>
            </select>
          </div>
          <div class="field">
            <label>題型</label>
            <select id="cqType">
              <option value="mc">單選題</option>
              <option value="tf">O/X 是非題</option>
            </select>
          </div>
          <div class="field" style="grid-column: 1 / -1;">
            <label>題目內容</label>
            <input id="cqText" type="text" placeholder="請輸入新題目..." />
          </div>
          <div class="field" id="cqOptionsWrap" style="grid-column: 1 / -1;">
            <label>選項（用「｜」或「|」分隔，例如：選項A|選項B|選項C）</label>
            <input id="cqOptions" type="text" placeholder="肥皂|飲料|泥土" />
          </div>
          <div class="field">
            <label>正確答案編號（第 1 個填 0，第 2 個填 1）</label>
            <input id="cqAnswer" type="number" min="0" max="5" value="0" />
          </div>
          <div class="field">
            <label>簡短解析</label>
            <input id="cqExplain" type="text" placeholder="答題後的說明小卡..." />
          </div>
          <div style="grid-column: 1 / -1;">
            <button class="btn btn-primary" id="btnAddQuestion">➕ 新增題目</button>
          </div>
        </div>
        <div id="customQList" style="margin-top: 14px;"></div>
      </div>
    </section>
  </main>

  <!-- QR Code Popup Modal -->
  <div id="qrModal" class="modal-backdrop hidden">
    <div class="modal-box">
      <h2 style="margin: 0 0 6px; color: #0369a1;">📱 掃描立即闖關</h2>
      <p style="margin: 0; color: var(--muted); font-weight: 700; font-size: 14px;">拿起平板相機掃描下方 QR Code！</p>
      <div class="qr-img-box" id="modalQrBox"></div>
      <div id="modalQrUrl" style="font-size: 12px; color: var(--muted); word-break: break-all; margin-bottom: 14px;"></div>
      <button class="btn btn-primary btn-block" id="btnCloseQrModal">關閉</button>
    </div>
  </div>

  <script>
    // ── 全域狀態 ─────────────────────────────────────────────
    let APP_CONFIG = null;
    let soundOn = true;
    let audioCtx = null;
    let adminPin = '';
    let lbMode = 'individual';
    let lbGrade = 'all';

    const state = {
      gradeGroup: 'mid',
      avatar: 'soap',
      studentName: '',
      className: '301',
      startTime: 0,
      quizQuestions: [],
      quizIndex: 0,
      quizScore: 0,
      virusScore: 0,
      sortScore: 0,
      combo: 0,
      maxCombo: 0,
      hearts: 3,
      correctCount: 0,
      answerLogs: [],
      qShownAt: 0,
      sortChallenge: null,
      sortPicked: [],
      sortPoolItems: [],
      virusTimer: null,
      virusSpawnTimer: null,
      virusTimeLeft: 20,
    };

    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

    function shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    // ── Web Audio API 音效合成引擎（免外部音檔） ──────────────
    function ensureAudio() {
      if (!soundOn) return null;
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }
    function playTone(freq, dur = 0.12, type = 'sine', vol = 0.18, delay = 0) {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }
    const sfx = {
      click: () => playTone(560, 0.06, 'triangle', 0.12),
      correct: (combo = 1) => {
        const base = Math.min(1.35, 1 + (combo - 1) * 0.07);
        playTone(523 * base, 0.12, 'triangle', 0.2, 0);
        playTone(659 * base, 0.12, 'triangle', 0.2, 0.08);
        playTone(784 * base, 0.22, 'triangle', 0.22, 0.16);
      },
      wrong: () => {
        playTone(260, 0.16, 'sawtooth', 0.12, 0);
        playTone(190, 0.24, 'sawtooth', 0.12, 0.12);
      },
      pop: () => playTone(760, 0.09, 'sine', 0.2, 0),
      badHit: () => playTone(180, 0.18, 'square', 0.12, 0),
      tick: () => playTone(920, 0.06, 'square', 0.08, 0),
      win: () => {
        [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.24, 'triangle', 0.22, i * 0.11));
      },
    };

    function speakText(text) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-TW';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }

    // ── 彩帶特效 ─────────────────────────────────────────────
    function launchConfetti() {
      const canvas = $('confettiCanvas');
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const colors = ['#38bdf8', '#10b981', '#fbbf24', '#f43f5e', '#a78bfa'];
      const parts = Array.from({ length: 110 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 5,
        size: 7 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.2,
      }));
      let frames = 0;
      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        parts.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        });
        frames++;
        if (frames < 140) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      draw();
    }

    // ── QR Code 產生器 ───────────────────────────────────────
    function renderQr(container, url, cellSize = 6) {
      if (typeof qrcode !== 'function') {
        container.innerHTML = '<div style="padding:18px;font-weight:700;">' + esc(url) + '</div>';
        return;
      }
      const qr = qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      container.innerHTML = qr.createImgTag(cellSize, 8);
    }

    // ── 畫面切換 ─────────────────────────────────────────────
    function showView(viewId) {
      ['viewHome', 'viewQuiz', 'viewVirus', 'viewSort', 'viewResult', 'viewLeaderboard', 'viewAdmin'].forEach((id) => {
        $(id).classList.toggle('hidden', id !== viewId);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ── 初始化 ───────────────────────────────────────────────
    async function init() {
      const res = await fetch('/api/config');
      APP_CONFIG = await res.json();

      // Render avatars
      $('avatarGrid').innerHTML = APP_CONFIG.avatars.map((a, idx) =>
        \`<div class="avatar-card \${idx === 0 ? 'selected' : ''}" data-avatar="\${esc(a.id)}">
          <span class="emoji">\${a.emoji}</span>
          <span class="name">\${esc(a.name)}</span>
        </div>\`
      ).join('');
      document.querySelectorAll('.avatar-card').forEach((el) => {
        el.addEventListener('click', () => {
          sfx.click();
          document.querySelectorAll('.avatar-card').forEach((x) => x.classList.remove('selected'));
          el.classList.add('selected');
          state.avatar = el.dataset.avatar;
        });
      });

      // URL query pre-fill (?grade=low&class=101)
      const params = new URLSearchParams(window.location.search);
      const qGrade = params.get('grade');
      if (['low', 'mid', 'high'].includes(qGrade)) {
        state.gradeGroup = qGrade;
        document.querySelectorAll('#gradePills .grade-pill').forEach((p) => {
          p.classList.toggle('selected', p.dataset.grade === qGrade);
        });
      }
      fillClasses(params.get('class'));

      // Restore last player name
      const savedName = localStorage.getItem('wanli_name');
      if (savedName) $('studentName').value = savedName;

      // Render admin QR
      updateAdminQr('all');

      if (${startAdmin ? 'true' : 'false'}) {
        showView('viewAdmin');
      }
    }

    function fillClasses(preferredClass) {
      const list = APP_CONFIG.classes.filter((c) => c.gradeGroup === state.gradeGroup);
      $('classSelect').innerHTML = list.map((c) =>
        \`<option value="\${esc(c.value)}">\${esc(c.label)}</option>\`
      ).join('');
      if (preferredClass && list.some((c) => c.value === preferredClass)) {
        $('classSelect').value = preferredClass;
      }
    }

    // ── 首頁事件 ─────────────────────────────────────────────
    document.querySelectorAll('#gradePills .grade-pill').forEach((el) => {
      el.addEventListener('click', () => {
        sfx.click();
        document.querySelectorAll('#gradePills .grade-pill').forEach((p) => p.classList.remove('selected'));
        el.classList.add('selected');
        state.gradeGroup = el.dataset.grade;
        fillClasses();
      });
    });

    $('btnStartGame').addEventListener('click', () => {
      const name = $('studentName').value.trim();
      if (!name) {
        $('homeError').textContent = '請先輸入你的姓名喔！';
        sfx.wrong();
        $('studentName').focus();
        return;
      }
      $('homeError').textContent = '';
      localStorage.setItem('wanli_name', name);
      state.studentName = name;
      state.className = $('classSelect').value;
      state.startTime = Date.now();
      state.quizScore = 0;
      state.virusScore = 0;
      state.sortScore = 0;
      state.combo = 0;
      state.maxCombo = 0;
      state.hearts = 3;
      state.correctCount = 0;
      state.answerLogs = [];
      state.quizIndex = 0;

      const bank = APP_CONFIG.quizBank[state.gradeGroup] || [];
      state.quizQuestions = shuffle(bank).slice(0, 5);

      sfx.click();
      showView('viewQuiz');
      renderQuizQuestion();
    });

    // ── 關卡 1：快問快答 ─────────────────────────────────────
    function renderQuizQuestion() {
      const q = state.quizQuestions[state.quizIndex];
      const total = state.quizQuestions.length;
      $('quizStageLabel').textContent = \`關卡 1/3｜第 \${state.quizIndex + 1}/\${total} 題\`;
      $('quizScore').textContent = state.quizScore;
      $('comboCount').textContent = state.combo;
      $('heartsText').textContent = '❤️'.repeat(Math.max(0, state.hearts)) + '🤍'.repeat(Math.max(0, 3 - state.hearts));
      $('quizProgress').style.width = \`\${(state.quizIndex / total) * 100}%\`;
      $('qCategory').textContent = '🏷️ ' + (q.category || '健康常識');
      $('qText').textContent = q.question;
      $('feedbackBox').classList.add('hidden');
      $('btnNextQ').classList.add('hidden');

      state.qShownAt = Date.now();

      $('optionsGrid').innerHTML = q.options.map((opt, idx) =>
        \`<button class="opt-btn" data-idx="\${idx}">\${esc(opt)}</button>\`
      ).join('');

      document.querySelectorAll('#optionsGrid .opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.idx)));
      });
    }

    $('btnSpeak').addEventListener('click', () => {
      const q = state.quizQuestions[state.quizIndex];
      if (!q) return;
      speakText(q.question + '。選項有：' + q.options.join('，'));
    });

    function handleAnswer(idx) {
      const q = state.quizQuestions[state.quizIndex];
      const isCorrect = idx === q.answer;
      const elapsedSec = (Date.now() - state.qShownAt) / 1000;
      const btns = document.querySelectorAll('#optionsGrid .opt-btn');
      btns.forEach((b) => { b.disabled = true; });
      btns[q.answer].classList.add('correct');

      state.answerLogs.push({
        questionId: q.id,
        questionText: q.question,
        isCorrect,
      });

      const fb = $('feedbackBox');
      fb.classList.remove('hidden', 'ok', 'err');

      if (isCorrect) {
        state.combo += 1;
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        state.correctCount += 1;
        const speedBonus = Math.max(0, Math.round(50 - elapsedSec * 5));
        const comboBonus = (state.combo - 1) * 20;
        const gained = 100 + speedBonus + comboBonus;
        state.quizScore += gained;
        sfx.correct(state.combo);
        fb.classList.add('ok');
        fb.innerHTML = \`<strong>🎉 答對了！+\${gained} 分\${state.combo >= 2 ? \`（\${state.combo} 連勝！）\` : ''}</strong>\${esc(q.explanation)}\`;
      } else {
        btns[idx].classList.add('wrong');
        state.combo = 0;
        state.hearts = Math.max(0, state.hearts - 1);
        sfx.wrong();
        fb.classList.add('err');
        fb.innerHTML = \`<strong>💡 差一點點！記住這個觀念：</strong>\${esc(q.explanation)}\`;
      }

      $('quizScore').textContent = state.quizScore;
      $('comboCount').textContent = state.combo;
      $('heartsText').textContent = '❤️'.repeat(Math.max(0, state.hearts)) + '🤍'.repeat(Math.max(0, 3 - state.hearts));

      const isLast = state.quizIndex >= state.quizQuestions.length - 1;
      $('btnNextQ').textContent = isLast ? '前往關卡 2：抓病毒大作戰 ➡️' : '下一題 ➡️';
      $('btnNextQ').classList.remove('hidden');
    }

    $('btnNextQ').addEventListener('click', () => {
      sfx.click();
      if (state.quizIndex < state.quizQuestions.length - 1) {
        state.quizIndex++;
        renderQuizQuestion();
      } else {
        showView('viewVirus');
        $('virusIntro').classList.remove('hidden');
        $('virusGrid').classList.add('hidden');
        $('virusScore').textContent = '0';
        $('virusTime').textContent = '20';
      }
    });

    // ── 關卡 2：抓病毒／防蚊大作戰 ───────────────────────────
    $('btnStartVirus').addEventListener('click', () => {
      sfx.click();
      $('virusIntro').classList.add('hidden');
      $('virusGrid').classList.remove('hidden');
      state.virusScore = 0;
      state.virusTimeLeft = 20;
      $('virusScore').textContent = '0';
      $('virusTime').textContent = '20';

      const grid = $('virusGrid');
      grid.innerHTML = Array.from({ length: 12 }, (_, i) =>
        \`<div class="virus-hole" data-hole="\${i}"></div>\`
      ).join('');
      const holes = [...grid.querySelectorAll('.virus-hole')];
      const holeData = new Array(12).fill(null);

      function clearHole(i) {
        holeData[i] = null;
        holes[i].className = 'virus-hole';
        holes[i].innerHTML = '';
      }

      holes.forEach((h, i) => {
        h.addEventListener('click', () => {
          const item = holeData[i];
          if (!item) return;
          const pop = document.createElement('span');
          pop.className = 'float-pop';
          if (item.kind === 'bad') {
            state.virusScore += 20;
            sfx.pop();
            pop.style.color = '#e11d48';
            pop.textContent = '+20';
          } else {
            state.virusScore = Math.max(0, state.virusScore - 10);
            sfx.badHit();
            pop.style.color = '#059669';
            pop.textContent = '-10';
          }
          $('virusScore').textContent = state.virusScore;
          clearHole(i);
          h.appendChild(pop);
          setTimeout(() => pop.remove(), 550);
        });
      });

      function spawn() {
        const emptyIdx = holeData.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
        if (emptyIdx.length === 0) return;
        const i = emptyIdx[Math.floor(Math.random() * emptyIdx.length)];
        const isBad = Math.random() < 0.72;
        const pool = isBad ? APP_CONFIG.virusTargets.bad : APP_CONFIG.virusTargets.good;
        const t = pool[Math.floor(Math.random() * pool.length)];
        holeData[i] = { kind: isBad ? 'bad' : 'good' };
        holes[i].className = 'virus-hole ' + (isBad ? 'bad' : 'good');
        holes[i].innerHTML = \`<span class="v-emoji">\${t.emoji}</span><span class="v-label">\${esc(t.label)}</span>\`;
        setTimeout(() => {
          if (holeData[i]) clearHole(i);
        }, isBad ? 1250 : 1450);
      }

      spawn();
      spawn();
      state.virusSpawnTimer = setInterval(spawn, 520);
      state.virusTimer = setInterval(() => {
        state.virusTimeLeft -= 1;
        $('virusTime').textContent = state.virusTimeLeft;
        if (state.virusTimeLeft <= 5 && state.virusTimeLeft > 0) sfx.tick();
        if (state.virusTimeLeft <= 0) {
          clearInterval(state.virusTimer);
          clearInterval(state.virusSpawnTimer);
          startSortStage();
        }
      }, 1000);
    });

    // ── 關卡 3：排序小遊戲 ───────────────────────────────────
    function startSortStage() {
      const list = APP_CONFIG.sortChallenges[state.gradeGroup] || APP_CONFIG.sortChallenges.mid;
      state.sortChallenge = list[Math.floor(Math.random() * list.length)];
      state.sortPicked = [];
      state.sortPoolItems = shuffle(state.sortChallenge.steps.map((text, correctIdx) => ({ text, correctIdx })));

      $('sortTitle').textContent = '🧩 ' + state.sortChallenge.title;
      $('sortHint').textContent = state.sortChallenge.hint;
      $('sortRunningScore').textContent = state.quizScore + state.virusScore;
      $('sortFeedback').classList.add('hidden');
      $('btnCheckSort').disabled = false;
      $('btnClearSort').disabled = false;
      renderSortUI();
      showView('viewSort');
    }

    function renderSortUI() {
      const slots = $('sortSlots');
      if (state.sortPicked.length === 0) {
        slots.innerHTML = '<span style="color:#64748b;font-weight:700;padding:8px;">還沒放任何卡片，快點下面的步驟排排看！</span>';
      } else {
        slots.innerHTML = state.sortPicked.map((item, pos) =>
          \`<button class="sort-chip placed" data-pos="\${pos}"><span class="num">\${pos + 1}</span>\${esc(item.text)}</button>\`
        ).join('');
        slots.querySelectorAll('.sort-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            sfx.click();
            const pos = Number(btn.dataset.pos);
            const [removed] = state.sortPicked.splice(pos, 1);
            state.sortPoolItems.push(removed);
            renderSortUI();
          });
        });
      }

      const pool = $('sortPool');
      pool.innerHTML = state.sortPoolItems.map((item, idx) =>
        \`<button class="sort-chip" data-idx="\${idx}">\${esc(item.text)}</button>\`
      ).join('');
      pool.querySelectorAll('.sort-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          sfx.click();
          const idx = Number(btn.dataset.idx);
          const [picked] = state.sortPoolItems.splice(idx, 1);
          state.sortPicked.push(picked);
          renderSortUI();
        });
      });
    }

    $('btnClearSort').addEventListener('click', () => {
      sfx.click();
      state.sortPoolItems = shuffle(state.sortChallenge.steps.map((text, correctIdx) => ({ text, correctIdx })));
      state.sortPicked = [];
      renderSortUI();
    });

    $('btnCheckSort').addEventListener('click', async () => {
      if (state.sortPicked.length < state.sortChallenge.steps.length) {
        sfx.wrong();
        const fb = $('sortFeedback');
        fb.classList.remove('hidden', 'ok');
        fb.classList.add('err');
        fb.innerHTML = '<strong>還沒排完喔！</strong>請把所有步驟卡片都排到上面格子裡再送出。';
        return;
      }

      let rightPos = 0;
      state.sortPicked.forEach((item, pos) => {
        if (item.correctIdx === pos) rightPos++;
      });
      const allRight = rightPos === state.sortChallenge.steps.length;
      state.sortScore = allRight ? 200 : rightPos * 30;
      $('btnCheckSort').disabled = true;
      $('btnClearSort').disabled = true;

      const fb = $('sortFeedback');
      fb.classList.remove('hidden', 'ok', 'err');
      if (allRight) {
        sfx.win();
        fb.classList.add('ok');
        fb.innerHTML = \`<strong>🎊 全部排對！+\${state.sortScore} 分</strong>\${esc(state.sortChallenge.explanation)}\`;
      } else {
        sfx.wrong();
        fb.classList.add('err');
        fb.innerHTML = \`<strong>排對 \${rightPos} 個步驟！+\${state.sortScore} 分</strong>正確順序：\${esc(state.sortChallenge.steps.join(' → '))}\`;
      }

      setTimeout(() => finishAndSubmit(), 1600);
    });

    // ── 結算、存入 D1、電子獎狀 ──────────────────────────────
    async function finishAndSubmit() {
      const totalScore = state.quizScore + state.virusScore + state.sortScore;
      const durationSec = Math.max(1, Math.round((Date.now() - state.startTime) / 1000));
      const av = APP_CONFIG.avatars.find((a) => a.id === state.avatar) || APP_CONFIG.avatars[0];

      $('resAvatar').textContent = av.emoji;
      $('resQuiz').textContent = state.quizScore;
      $('resVirus').textContent = state.virusScore;
      $('resSort').textContent = state.sortScore;
      $('resTotal').textContent = totalScore;

      const badge =
        totalScore >= 850 ? '終極防疫大師' :
        totalScore >= 600 ? '超級衛生小達人' :
        totalScore >= 350 ? '活力健康小尖兵' : '勇敢挑戰小勇士';
      $('resTitle').textContent = \`恭喜 \${state.studentName}！獲得「\${badge}」\`;

      showView('viewResult');
      launchConfetti();
      sfx.win();
      drawCertificate(state.studentName, state.className, totalScore, badge, av.emoji);

      try {
        const res = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            studentName: state.studentName,
            className: state.className,
            gradeGroup: state.gradeGroup,
            avatar: state.avatar,
            quizScore: state.quizScore,
            virusScore: state.virusScore,
            sortScore: state.sortScore,
            maxCombo: state.maxCombo,
            correctCount: state.correctCount,
            totalQuestions: state.quizQuestions.length,
            durationSec,
            answers: state.answerLogs,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          $('resRankText').textContent = \`✅ 已存入排行榜！你目前在\${APP_CONFIG.gradeLabels[state.gradeGroup]}排名第 \${data.rank} / \${data.totalPlayersInGrade} 名！\`;
        } else {
          $('resRankText').textContent = '⚠️ 儲存時發生小狀況：' + (data.error || '請稍後再試');
        }
      } catch {
        $('resRankText').textContent = '⚠️ 目前網路連線不穩，獎狀仍可下載保存！';
      }
    }

    function drawCertificate(name, className, score, badge, emoji) {
      const c = $('certCanvas');
      const ctx = c.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
      grad.addColorStop(0, '#e0f2fe');
      grad.addColorStop(0.5, '#ffffff');
      grad.addColorStop(1, '#dcfce7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 14;
      ctx.strokeRect(24, 24, c.width - 48, c.height - 48);
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, c.width - 84, c.height - 84);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0369a1';
      ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
      ctx.fillText('萬里國小 防疫小尖兵 榮譽獎狀', c.width / 2, 118);

      ctx.font = '72px sans-serif';
      ctx.fillText(emoji, c.width / 2, 212);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 44px "Noto Sans TC", sans-serif';
      ctx.fillText(\`\${className} 班　\${name}\`, c.width / 2, 290);

      ctx.fillStyle = '#334155';
      ctx.font = 'bold 26px "Noto Sans TC", sans-serif';
      ctx.fillText(\`勇敢完成三道防疫健康大闖關，總分 \${score} 分！\`, c.width / 2, 348);

      ctx.fillStyle = '#d97706';
      ctx.font = 'bold 36px "Noto Sans TC", sans-serif';
      ctx.fillText(\`榮獲稱號：「\${badge}」\`, c.width / 2, 418);

      ctx.fillStyle = '#64748b';
      ctx.font = '20px "Noto Sans TC", sans-serif';
      const today = new Date().toLocaleDateString('zh-TW');
      ctx.fillText(\`衛生福利部國民健康署 × 疾病管制署 校園衛教活動　\${today}\`, c.width / 2, 496);
    }

    $('btnDownloadCert').addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = \`萬里國小防疫小尖兵_\${state.className}_\${state.studentName}.png\`;
      a.href = $('certCanvas').toDataURL('image/png');
      a.click();
    });

    // ── 排行榜 ───────────────────────────────────────────────
    async function loadLeaderboard() {
      const res = await fetch(\`/api/leaderboard?grade=\${lbGrade}&mask=1\`);
      const data = await res.json();
      const tbl = $('lbTable');
      const empty = $('lbEmpty');

      if (lbMode === 'individual') {
        if (!data.individual.length) {
          tbl.innerHTML = '';
          empty.classList.remove('hidden');
          return;
        }
        empty.classList.add('hidden');
        tbl.innerHTML = \`
          <thead><tr><th class="lb-rank">名次</th><th>班級</th><th>姓名</th><th>年段</th><th>總分</th><th>秒數</th></tr></thead>
          <tbody>
            \${data.individual.map((r) => {
              const medal = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : r.rank;
              const gShort = r.gradeGroup === 'low' ? '低' : r.gradeGroup === 'mid' ? '中' : '高';
              return \`<tr>
                <td class="lb-rank">\${medal}</td>
                <td>\${esc(r.className)}</td>
                <td><b>\${esc(r.displayName)}</b></td>
                <td>\${gShort}</td>
                <td><b style="color:#0369a1;">\${r.totalScore}</b></td>
                <td>\${r.durationSec}s</td>
              </tr>\`;
            }).join('')}
          </tbody>\`;
      } else {
        if (!data.classes.length) {
          tbl.innerHTML = '';
          empty.classList.remove('hidden');
          return;
        }
        empty.classList.add('hidden');
        tbl.innerHTML = \`
          <thead><tr><th class="lb-rank">名次</th><th>班級</th><th>參與人數</th><th>班級平均分</th><th>最高分</th></tr></thead>
          <tbody>
            \${data.classes.map((r) => {
              const medal = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : r.rank;
              return \`<tr>
                <td class="lb-rank">\${medal}</td>
                <td><b>\${esc(r.className)}</b></td>
                <td>\${r.playerCount} 人</td>
                <td><b style="color:#059669;">\${r.avgScore}</b></td>
                <td>\${r.maxScore}</td>
              </tr>\`;
            }).join('')}
          </tbody>\`;
      }
    }

    document.querySelectorAll('#lbModeTabs .tab-btn').forEach((b) => {
      b.addEventListener('click', () => {
        sfx.click();
        document.querySelectorAll('#lbModeTabs .tab-btn').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        lbMode = b.dataset.mode;
        loadLeaderboard();
      });
    });
    document.querySelectorAll('#lbGradeTabs .tab-btn').forEach((b) => {
      b.addEventListener('click', () => {
        sfx.click();
        document.querySelectorAll('#lbGradeTabs .tab-btn').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        lbGrade = b.dataset.grade;
        loadLeaderboard();
      });
    });

    // ── 老師專區 ─────────────────────────────────────────────
    function updateAdminQr(mode) {
      const base = window.location.origin;
      const url = mode === 'all' ? base : \`\${base}/?grade=\${mode}\`;
      renderQr($('adminQrBox'), url, 7);
      $('adminQrUrl').textContent = url;
    }
    document.querySelectorAll('#adminQrTabs .tab-btn').forEach((b) => {
      b.addEventListener('click', () => {
        sfx.click();
        document.querySelectorAll('#adminQrTabs .tab-btn').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        updateAdminQr(b.dataset.qr);
      });
    });

    async function loadAdminStats() {
      const res = await fetch('/api/admin/stats', { headers: { 'x-admin-pin': adminPin } });
      const data = await res.json();
      if (!res.ok) {
        $('adminLoginErr').textContent = data.error || '驗證失敗';
        return false;
      }
      $('adminLoginErr').textContent = '';
      $('adminLoginBox').classList.add('hidden');
      $('adminDashboard').classList.remove('hidden');

      $('adminStatGrid').innerHTML = \`
        <div class="stat-box"><div class="s-label">總參與人次</div><div class="s-val">\${data.summary.total_plays || 0}</div></div>
        <div class="stat-box"><div class="s-label">參與班級數</div><div class="s-val">\${data.summary.active_classes || 0}</div></div>
        <div class="stat-box"><div class="s-label">全校平均分</div><div class="s-val">\${data.summary.avg_score || 0}</div></div>
        <div class="stat-box"><div class="s-label">目前最高分</div><div class="s-val">\${data.summary.max_score || 0}</div></div>
      \`;

      $('missedTable').innerHTML = data.missedQuestions.length
        ? \`<thead><tr><th>題目</th><th>作答次數</th><th>答錯率</th></tr></thead><tbody>\` +
          data.missedQuestions.map((m) =>
            \`<tr><td>\${esc(m.question_text)}</td><td>\${m.attempts}</td><td><b style="color:#e11d48;">\${m.wrong_rate}%</b></td></tr>\`
          ).join('') + '</tbody>'
        : '<tr><td style="padding:14px;color:#64748b;font-weight:700;">目前還沒有足夠的答題紀錄。</td></tr>';

      await renderCustomQuestions();
      return true;
    }

    async function renderCustomQuestions() {
      const cfg = await (await fetch('/api/config')).json();
      APP_CONFIG = cfg;
      const box = $('customQList');
      if (!cfg.customQuestions.length) {
        box.innerHTML = '<p style="color:#64748b;font-weight:700;font-size:14px;">目前尚未新增自訂題目。</p>';
        return;
      }
      box.innerHTML = cfg.customQuestions.map((q) =>
        \`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;border:2px solid #e2e8f0;margin-bottom:8px;">
          <div><b>[\${esc(q.grade_group)}]</b> \${esc(q.question)}</div>
          <button class="icon-btn" onclick="deleteCustomQ('\${esc(q.id)}')">🗑️</button>
        </div>\`
      ).join('');
    }
    window.deleteCustomQ = async (id) => {
      if (!confirm('確定要刪除這道自訂題目嗎？')) return;
      await fetch('/api/admin/questions/' + id, { method: 'DELETE', headers: { 'x-admin-pin': adminPin } });
      renderCustomQuestions();
    };

    $('btnAdminLogin').addEventListener('click', async () => {
      adminPin = $('adminPinInput').value.trim();
      await loadAdminStats();
    });
    $('btnRefreshAdmin').addEventListener('click', loadAdminStats);

    $('btnExportCsv').addEventListener('click', async () => {
      const res = await fetch('/api/admin/export', { headers: { 'x-admin-pin': adminPin } });
      if (!res.ok) return alert('匯出失敗，請重新登入管理專區。');
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'wanli-health-hero-scores.csv';
      a.click();
    });

    $('btnResetScores').addEventListener('click', async () => {
      if (!confirm('確定要清空所有學生成績與答題紀錄嗎？此動作無法復原。')) return;
      const res = await fetch('/api/admin/reset', { method: 'POST', headers: { 'x-admin-pin': adminPin } });
      if (res.ok) {
        alert('已清空所有成績！');
        loadAdminStats();
      }
    });

    $('cqType').addEventListener('change', () => {
      $('cqOptionsWrap').classList.toggle('hidden', $('cqType').value === 'tf');
    });

    $('btnAddQuestion').addEventListener('click', async () => {
      const type = $('cqType').value;
      const options = type === 'tf'
        ? ['⭕ 正確', '❌ 錯誤']
        : $('cqOptions').value.split(/[|｜]/).map((s) => s.trim()).filter(Boolean);
      const res = await fetch('/api/admin/questions', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-pin': adminPin },
        body: JSON.stringify({
          gradeGroup: $('cqGrade').value,
          type,
          question: $('cqText').value.trim(),
          options,
          answer: Number($('cqAnswer').value) || 0,
          explanation: $('cqExplain').value.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.error || '新增失敗');
      $('cqText').value = '';
      $('cqOptions').value = '';
      $('cqExplain').value = '';
      alert('題目已新增！學生重新進入闖關就會抽到喔！');
      renderCustomQuestions();
    });

    // ── Top Bar 導覽 ─────────────────────────────────────────
    $('homeBrand').addEventListener('click', () => { sfx.click(); showView('viewHome'); });
    $('btnSound').addEventListener('click', () => {
      soundOn = !soundOn;
      $('btnSound').textContent = soundOn ? '🔊 音效開' : '🔇 靜音';
    });
    $('btnQrModal').addEventListener('click', () => {
      sfx.click();
      const url = window.location.origin;
      renderQr($('modalQrBox'), url, 7);
      $('modalQrUrl').textContent = url;
      $('qrModal').classList.remove('hidden');
    });
    $('btnCloseQrModal').addEventListener('click', () => $('qrModal').classList.add('hidden'));
    $('qrModal').addEventListener('click', (e) => { if (e.target === $('qrModal')) $('qrModal').classList.add('hidden'); });
    $('btnLeaderboard').addEventListener('click', () => { sfx.click(); showView('viewLeaderboard'); loadLeaderboard(); });
    $('btnGoLb').addEventListener('click', () => { sfx.click(); showView('viewLeaderboard'); loadLeaderboard(); });
    $('btnLbRefresh').addEventListener('click', loadLeaderboard);
    $('btnLbBack').addEventListener('click', () => { sfx.click(); showView('viewHome'); });
    $('btnPlayAgain').addEventListener('click', () => { sfx.click(); showView('viewHome'); });
    $('btnAdmin').addEventListener('click', () => { sfx.click(); showView('viewAdmin'); });
    $('btnAdminBack').addEventListener('click', () => { sfx.click(); showView('viewHome'); });

    init();
  </script>
</body>
</html>`;
}
