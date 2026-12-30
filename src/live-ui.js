// 萬里國小「防疫小尖兵」10人即時連線 PK 對戰介面（學生端 /live ＋ 老師控場端 /live-host）

export function renderLiveHtml(isHost = false) {
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${isHost ? '老師控場台｜' : ''}萬里國小 防疫小尖兵 10人即時PK戰</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"></script>
  <style>
    :root {
      --bg1: #0f172a; --bg2: #1e1b4b; --card: rgba(30,41,59,0.92);
      --border: rgba(148,163,184,0.28); --ink: #f8fafc; --muted: #94a3b8;
      --cyan: #22d3ee; --pink: #fb7185; --amber: #fbbf24; --green: #34d399; --violet: #a78bfa;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0; padding: 0; min-height: 100vh;
      font-family: 'Noto Sans TC', system-ui, sans-serif;
      color: var(--ink);
      background: radial-gradient(circle at top right, #312e81 0%, #0f172a 55%, #020617 100%);
    }
    body { padding-bottom: 48px; }
    .topbar {
      position: sticky; top: 0; z-index: 40;
      background: rgba(15,23,42,0.88); backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink); }
    .brand-icon {
      width: 42px; height: 42px; border-radius: 14px;
      background: linear-gradient(135deg, #f43f5e, #fbbf24);
      display: grid; place-items: center; font-size: 22px;
      box-shadow: 0 0 18px rgba(251,191,36,0.45);
    }
    .top-btn {
      border: 1.5px solid var(--border); background: rgba(255,255,255,0.08);
      color: var(--ink); border-radius: 999px; padding: 7px 14px;
      font-size: 13px; font-weight: 800; cursor: pointer; text-decoration: none; font-family: inherit;
    }
    .container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
    .card {
      background: var(--card); border: 2px solid var(--border);
      border-radius: 24px; padding: 22px;
      box-shadow: 0 18px 45px rgba(0,0,0,0.45);
    }
    .hidden { display: none !important; }
    h1, h2, h3 { margin-top: 0; }
    .glow-title {
      font-size: clamp(26px, 4.5vw, 38px); font-weight: 900; margin-bottom: 6px;
      background: linear-gradient(90deg, #38bdf8, #fbbf24, #fb7185);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .btn {
      border: none; border-radius: 18px; padding: 14px 22px; font-size: 17px; font-weight: 900;
      cursor: pointer; font-family: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      transition: transform .1s ease, filter .15s ease;
    }
    .btn:active { transform: translateY(3px); }
    .btn:disabled { opacity: .45; cursor: not-allowed; }
    .btn-fire { background: linear-gradient(135deg, #f43f5e, #f59e0b); color: #fff; box-shadow: 0 5px 0 #be123c; }
    .btn-cyan { background: linear-gradient(135deg, #06b6d4, #3b82f6); color: #fff; box-shadow: 0 5px 0 #1d4ed8; }
    .btn-green { background: linear-gradient(135deg, #10b981, #059669); color: #fff; box-shadow: 0 5px 0 #047857; }
    .btn-amber { background: linear-gradient(135deg, #fbbf24, #d97706); color: #0f172a; box-shadow: 0 5px 0 #b45309; }
    .btn-ghost { background: rgba(255,255,255,0.1); color: var(--ink); border: 2px solid var(--border); }
    .btn-block { width: 100%; }

    .grid-2 { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; }
    @media (max-width: 820px) { .grid-2 { grid-template-columns: 1fr; } }

    .field { margin-bottom: 12px; }
    .field label { display: block; font-size: 13px; font-weight: 800; color: var(--cyan); margin-bottom: 5px; }
    .field input, .field select {
      width: 100%; padding: 12px 14px; border-radius: 14px;
      border: 2px solid var(--border); background: #0f172a; color: var(--ink);
      font-size: 16px; font-weight: 700; font-family: inherit; outline: none;
    }
    .field input:focus, .field select:focus { border-color: var(--cyan); }

    .avatar-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .av-card {
      border: 2px solid var(--border); border-radius: 16px; padding: 10px 4px;
      text-align: center; cursor: pointer; background: rgba(15,23,42,0.6);
    }
    .av-card.selected { border-color: var(--amber); background: rgba(251,191,36,0.16); transform: scale(1.04); }
    .av-card .e { font-size: 30px; display: block; }
    .av-card .n { font-size: 11px; font-weight: 800; color: #e2e8f0; }

    /* Room code badge */
    .room-code-big {
      font-size: clamp(42px, 8vw, 64px); font-weight: 900; letter-spacing: 8px;
      color: var(--amber); text-shadow: 0 0 24px rgba(251,191,36,0.5);
      line-height: 1.05;
    }
    .qr-box { display: inline-block; background: #fff; padding: 10px; border-radius: 16px; margin: 10px 0; }

    /* Player chips */
    .roster-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(135px, 1fr)); gap: 10px; }
    .p-chip {
      background: rgba(15,23,42,0.8); border: 2px solid var(--border); border-radius: 16px;
      padding: 10px; display: flex; align-items: center; gap: 8px; font-weight: 800;
    }
    .p-chip.answered { border-color: var(--green); background: rgba(16,185,129,0.16); }

    /* Answer Buttons (Kahoot style!) */
    .battle-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 16px; }
    @media (max-width: 600px) { .battle-opts { grid-template-columns: 1fr; } }
    .b-opt {
      border: none; border-radius: 20px; padding: 22px 18px; min-height: 92px;
      font-size: 20px; font-weight: 900; color: #fff; cursor: pointer;
      display: flex; align-items: center; gap: 12px; text-align: left; font-family: inherit;
      transition: transform .1s ease, opacity .2s ease;
    }
    .b-opt:active:not(:disabled) { transform: scale(0.96); }
    .b-opt:disabled { cursor: default; }
    .b-opt.c0 { background: linear-gradient(135deg, #ef4444, #dc2626); box-shadow: 0 6px 0 #991b1b; }
    .b-opt.c1 { background: linear-gradient(135deg, #3b82f6, #2563eb); box-shadow: 0 6px 0 #1e40af; }
    .b-opt.c2 { background: linear-gradient(135deg, #f59e0b, #d97706); box-shadow: 0 6px 0 #92400e; }
    .b-opt.c3 { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 6px 0 #065f46; }
    .b-opt .sym { font-size: 24px; opacity: .9; }
    .b-opt.dim { opacity: 0.35; }
    .b-opt.chosen { outline: 4px solid #fff; }

    /* Countdown bar */
    .timer-wrap {
      width: 100%; height: 14px; background: rgba(255,255,255,0.12);
      border-radius: 999px; overflow: hidden; margin: 12px 0;
    }
    .timer-fill {
      height: 100%; background: linear-gradient(90deg, #34d399, #fbbf24, #fb7185);
      transition: width .2s linear;
    }

    /* Live Leaderboard */
    .lb-row {
      display: grid; grid-template-columns: 44px 1fr auto; align-items: center; gap: 10px;
      padding: 10px 12px; border-radius: 14px; margin-bottom: 8px;
      background: rgba(15,23,42,0.75); border: 1.5px solid var(--border);
      transition: all .25s ease;
    }
    .lb-row.top1 { border-color: #fbbf24; background: rgba(251,191,36,0.16); }
    .lb-row.top2 { border-color: #cbd5e1; background: rgba(203,213,225,0.12); }
    .lb-row.top3 { border-color: #fb923c; background: rgba(251,146,60,0.14); }
    .lb-row.me { box-shadow: 0 0 0 2px var(--cyan); }
    .lb-score { font-size: 20px; font-weight: 900; color: var(--amber); }

    /* Question picker */
    .q-pick-list { max-height: 360px; overflow-y: auto; padding-right: 4px; }
    .q-pick-item {
      display: flex; align-items: flex-start; gap: 10px;
      padding: 10px 12px; border-radius: 14px; margin-bottom: 8px;
      background: rgba(15,23,42,0.65); border: 1.5px solid var(--border); cursor: pointer;
    }
    .q-pick-item input { width: 20px; height: 20px; margin-top: 2px; flex-shrink: 0; accent-color: var(--amber); }
    .q-pick-item .qt { font-weight: 700; font-size: 14px; line-height: 1.4; }
    .q-pick-item .qm { font-size: 11px; color: var(--cyan); font-weight: 800; }

    /* Bar chart */
    .bar-row { display: grid; grid-template-columns: 1fr 70px; gap: 10px; align-items: center; margin-bottom: 8px; }
    .bar-track { background: rgba(255,255,255,0.1); border-radius: 10px; overflow: hidden; height: 34px; position: relative; display: flex; align-items: center; padding: 0 10px; }
    .bar-fill { position: absolute; left: 0; top: 0; bottom: 0; opacity: 0.85; border-radius: 10px; transition: width .35s ease; }
    .bar-label { position: relative; z-index: 2; font-size: 14px; font-weight: 800; }

    /* Podium */
    .podium { display: flex; align-items: flex-end; justify-content: center; gap: 14px; margin: 22px 0; min-height: 220px; }
    .pod-col { flex: 1; max-width: 190px; text-align: center; }
    .pod-box {
      border-radius: 20px 20px 8px 8px; padding: 14px 8px; font-weight: 900;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
    }
    .pod1 { height: 185px; background: linear-gradient(180deg, #fbbf24, #d97706); color: #0f172a; }
    .pod2 { height: 140px; background: linear-gradient(180deg, #e2e8f0, #94a3b8); color: #0f172a; }
    .pod3 { height: 110px; background: linear-gradient(180deg, #fb923c, #c2410c); color: #fff; }

    #confettiCanvas { position: fixed; inset: 0; pointer-events: none; z-index: 90; }
    .pill { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 999px; font-size: 13px; font-weight: 900; background: rgba(255,255,255,0.1); }
  </style>
</head>
<body>
  <canvas id="confettiCanvas"></canvas>
  <header class="topbar">
    <a class="brand" href="/">
      <div class="brand-icon">⚡</div>
      <div>
        <div style="font-weight:900;font-size:17px;line-height:1.1;">萬里國小｜10人即時 PK 戰</div>
        <div style="font-size:11px;color:var(--amber);font-weight:800;">${isHost ? '主持老師控場台' : '學生搶答對戰端'}</div>
      </div>
    </a>
    <div style="display:flex;gap:8px;align-items:center;">
      <button class="top-btn" id="btnSound">🔊 音效開</button>
      <a class="top-btn" href="/">🏠 回單人闖關</a>
      <a class="top-btn" href="${isHost ? '/live' : '/live-host'}">${isHost ? '👦 學生畫面' : '👩‍🏫 老師開房'}</a>
    </div>
  </header>

  <main class="container">
    <!-- ==================== 老師控場台 (/live-host) ==================== -->
    <div id="hostApp" class="${isHost ? '' : 'hidden'}">
      <!-- 1. 登入 + 選題開房 -->
      <section id="hostSetup" class="card">
        <div style="text-align:center;margin-bottom:16px;">
          <div class="glow-title">👩‍🏫 老師控場台：建立 10 人 PK 賽</div>
          <p style="color:var(--muted);font-weight:700;margin:0;">勾選要挑戰的題目，學生掃 QR Code 登入後，由你一題一題控場推進！</p>
        </div>

        <div id="hostPinBox" style="background:rgba(251,191,36,0.12);border:2px solid rgba(251,191,36,0.45);border-radius:18px;padding:16px;margin-bottom:16px;">
          <label style="font-weight:900;color:var(--amber);display:block;margin-bottom:6px;">🔒 請先輸入老師管理密碼（與後台相同）</label>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <input id="hostPinInput" type="password" placeholder="輸入管理密碼" style="flex:1;min-width:180px;padding:12px 14px;border-radius:12px;border:2px solid var(--border);background:#0f172a;color:#fff;font-size:16px;" />
            <button class="btn btn-amber" id="btnHostUnlock">解鎖並載入題庫</button>
          </div>
          <div id="hostPinErr" style="color:var(--pink);font-weight:800;margin-top:6px;"></div>
        </div>

        <div id="hostBuilder" class="hidden">
          <div class="grid-2">
            <div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button class="top-btn" data-pick="low">🌱 低年級全選</button>
                <button class="top-btn" data-pick="mid">🚀 中年級全選</button>
                <button class="top-btn" data-pick="high">👑 高年級全選</button>
                <button class="top-btn" data-pick="rand5">🎲 隨機 5 題</button>
                <button class="top-btn" data-pick="clear">清空</button>
              </div>
              <div class="q-pick-list" id="qPickList"></div>
            </div>
            <div>
              <div class="field">
                <label>比賽名稱</label>
                <input id="roomTitleInput" type="text" value="萬里國小 防疫搶答PK戰" />
              </div>
              <div class="field">
                <label>每題作答秒數</label>
                <select id="timeLimitInput">
                  <option value="10">10 秒（超刺激！）</option>
                  <option value="15" selected>15 秒（推薦）</option>
                  <option value="20">20 秒（低年級友善）</option>
                  <option value="30">30 秒（慢慢思考）</option>
                </select>
              </div>
              <div class="field">
                <label>最多同時參戰人數</label>
                <select id="maxPlayersInput">
                  <option value="10" selected>10 人（推薦一組）</option>
                  <option value="20">20 人</option>
                  <option value="30">30 人（全班）</option>
                </select>
              </div>
              <div style="background:rgba(34,211,238,0.1);border:2px solid rgba(34,211,238,0.35);border-radius:16px;padding:12px;margin:14px 0;font-weight:800;">
                已選取 <span id="selectedCount" style="color:var(--amber);font-size:22px;">0</span> 題
              </div>
              <button class="btn btn-fire btn-block" id="btnCreateRoom">🔥 建立對戰房間！</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. 控場大廳與進行中畫面 -->
      <section id="hostLive" class="hidden">
        <div class="grid-2">
          <!-- 左側：房間資訊 + 題目控制 -->
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <span class="pill" id="hostStatusPill">等待學生加入</span>
              <span class="pill">👥 <span id="hostPlayerCount">0</span> / <span id="hostMaxPlayers">10</span> 人</span>
            </div>

            <!-- Lobby QR -->
            <div id="hostLobbyPanel" style="text-align:center;">
              <div style="color:var(--muted);font-weight:800;font-size:14px;">請學生打開平板掃描或輸入房號：</div>
              <div class="room-code-big" id="hostRoomCode">----</div>
              <div><div class="qr-box" id="hostQrBox"></div></div>
              <div id="hostJoinUrl" style="font-size:12px;color:var(--muted);word-break:break-all;margin-bottom:12px;"></div>
              <button class="btn btn-fire btn-block" id="btnHostStart">🚀 開始第 1 題！</button>
            </div>

            <!-- Question / Leaderboard Control -->
            <div id="hostGamePanel" class="hidden">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span class="pill" id="hostQLabel">第 1 / 5 題</span>
                <span class="pill" style="color:var(--amber);">⏱️ <span id="hostTimer">15</span>s</span>
              </div>
              <div class="timer-wrap"><div class="timer-fill" id="hostTimerBar" style="width:100%"></div></div>
              <h2 id="hostQText" style="font-size:24px;line-height:1.4;margin:10px 0;"></h2>
              <div id="hostBarChart" style="margin:14px 0;"></div>
              <div style="background:rgba(16,185,129,0.12);border:1.5px solid rgba(16,185,129,0.4);border-radius:14px;padding:10px 14px;margin-bottom:14px;font-weight:800;text-align:center;">
                已作答：<span id="hostAnsweredCount" style="color:var(--green);font-size:22px;">0</span> / <span id="hostTotalForQ">0</span> 人
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-amber" style="flex:1;" id="btnRevealQ">📊 揭曉答案</button>
                <button class="btn btn-cyan" style="flex:1;" id="btnHostNext">➡️ 下一題</button>
                <button class="btn btn-green" style="flex:1;" id="btnHostFinish">🏆 結束看頒獎台</button>
              </div>
            </div>

            <!-- Roster -->
            <div style="margin-top:18px;">
              <div style="font-size:13px;font-weight:800;color:var(--cyan);margin-bottom:8px;">已加入選手（綠色框＝已完成作答）</div>
              <div class="roster-grid" id="hostRoster"></div>
            </div>
          </div>

          <!-- 右側：永遠可見的即時排行榜！ -->
          <div class="card">
            <h3 style="margin-bottom:12px;color:var(--amber);">🏆 即時排行榜（每秒更新）</h3>
            <div id="hostLeaderboard"><p style="color:var(--muted);font-weight:700;">等待選手得分...</p></div>
            <div style="margin-top:16px;text-align:center;">
              <button class="btn btn-ghost" style="padding:10px 16px;font-size:14px;" id="btnNewRoom">🔄 重新開新房間</button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- ==================== 學生搶答端 (/live) ==================== -->
    <div id="studentApp" class="${isHost ? 'hidden' : ''}">
      <!-- 1. 登入畫面 -->
      <section id="stuJoin" class="card" style="max-width:560px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:16px;">
          <div class="glow-title">⚡ 10人即時 PK 對戰</div>
          <p style="color:var(--muted);font-weight:700;margin:0;">輸入老師螢幕上的房號，準備搶答衝第一！</p>
        </div>
        <div class="field">
          <label>1. 房間代碼（4 位數字）</label>
          <input id="stuRoomInput" type="text" maxlength="6" placeholder="例如：4821" style="text-align:center;font-size:26px;letter-spacing:6px;color:var(--amber);" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label>2. 班級</label>
            <select id="stuClass"></select>
          </div>
          <div class="field">
            <label>3. 姓名</label>
            <input id="stuName" type="text" maxlength="16" placeholder="王小明" />
          </div>
        </div>
        <div class="field">
          <label>4. 選擇對戰角色</label>
          <div class="avatar-grid" id="stuAvatars"></div>
        </div>
        <button class="btn btn-fire btn-block" id="btnStuJoin" style="margin-top:12px;">🚀 加入搶答戰場！</button>
        <p id="stuJoinErr" style="color:var(--pink);font-weight:800;text-align:center;margin:10px 0 0;"></p>
      </section>

      <!-- 2. 等候室 -->
      <section id="stuLobby" class="card hidden" style="max-width:640px;margin:0 auto;text-align:center;">
        <div style="font-size:52px;" id="stuLobbyEmoji">🫧</div>
        <h2 style="margin:6px 0;color:var(--amber);">已進入戰場！等待老師開戰...</h2>
        <div class="pill" style="margin-bottom:14px;">房號：<span id="stuLobbyRoom"></span>　｜　選手：<span id="stuLobbyCount">0/10</span></div>
        <div class="roster-grid" id="stuLobbyRoster" style="text-align:left;"></div>
      </section>

      <!-- 3. 作答畫面 -->
      <section id="stuQuestion" class="card hidden">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span class="pill" id="stuQLabel">第 1 題</span>
          <span class="pill" style="color:var(--amber);">🔥 <span id="stuScore">0</span> 分</span>
          <span class="pill" style="color:var(--pink);">⏱️ <span id="stuTimer">15</span>s</span>
        </div>
        <div class="timer-wrap"><div class="timer-fill" id="stuTimerBar" style="width:100%"></div></div>
        <h2 id="stuQText" style="font-size:clamp(22px,4vw,30px);line-height:1.4;margin:12px 0;"></h2>
        <div class="battle-opts" id="stuOptions"></div>
        <div id="stuFeedback" class="hidden" style="margin-top:16px;padding:16px;border-radius:18px;text-align:center;font-weight:900;font-size:20px;"></div>
      </section>

      <!-- 4. 題間即時排行榜（等老師按下一題） -->
      <section id="stuLeaderboard" class="card hidden" style="max-width:680px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:12px;">
          <div class="pill" style="color:var(--cyan);margin-bottom:6px;">⏳ 等待老師按「下一題」...</div>
          <h2 id="stuExplainTitle" style="margin:4px 0;color:var(--amber);">🏆 即時戰況排行榜</h2>
          <p id="stuExplainText" style="color:#cbd5e1;font-weight:700;margin:4px 0 0;"></p>
        </div>
        <div id="stuLbList"></div>
      </section>

      <!-- 5. 頒獎台 -->
      <section id="stuFinished" class="card hidden" style="max-width:760px;margin:0 auto;text-align:center;">
        <div class="glow-title">🎉 挑戰結束！恭喜前三名！</div>
        <div class="podium" id="podiumBox"></div>
        <div id="finalFullLb" style="text-align:left;margin-top:16px;"></div>
        <button class="btn btn-cyan" style="margin-top:18px;" onclick="location.href='/live'">🔁 參加下一場比賽</button>
      </section>
    </div>
  </main>

  <script>
    const IS_HOST = __IS_HOST__;
    const SYMS = ['▲', '◆', '●', '■'];
    let APP_CFG = null, soundOn = true, audioCtx = null;
    let hostPin = '', hostRoom = null, hostPoll = null, hostTimerTick = null;
    let stuRoom = null, stuPlayerId = null, stuAvatar = 'soap', stuPoll = null, stuTimerTick = null;
    let stuLastQIdx = -1, stuLastStatus = '', stuAnsweredQ = -1, stuLocalChoice = -1;
    let hostLastStatus = '', hostLastQIdx = -1;

    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

    function ensureAudio() {
      if (!soundOn) return null;
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }
    function tone(f, d = 0.12, t = 'triangle', v = 0.2, delay = 0) {
      const ctx = ensureAudio(); if (!ctx) return;
      const n = ctx.currentTime + delay; const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = t; o.frequency.setValueAtTime(f, n); g.gain.setValueAtTime(v, n);
      g.gain.exponentialRampToValueAtTime(0.001, n + d); o.connect(g); g.connect(ctx.destination);
      o.start(n); o.stop(n + d);
    }
    const sfx = {
      go: () => { tone(523, 0.1, 'triangle', 0.2, 0); tone(784, 0.22, 'triangle', 0.22, 0.1); },
      ok: () => { tone(587, 0.1, 'triangle', 0.2, 0); tone(880, 0.22, 'triangle', 0.24, 0.09); },
      err: () => { tone(240, 0.16, 'sawtooth', 0.14, 0); tone(180, 0.22, 'sawtooth', 0.14, 0.12); },
      tick: () => tone(940, 0.05, 'square', 0.09, 0),
      win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'triangle', 0.22, i * 0.11)),
    };

    function confetti() {
      const c = $('confettiCanvas'), ctx = c.getContext('2d');
      c.width = window.innerWidth; c.height = window.innerHeight;
      const cols = ['#22d3ee', '#fbbf24', '#fb7185', '#34d399', '#a78bfa'];
      const pts = Array.from({ length: 120 }, () => ({
        x: Math.random() * c.width, y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 7, vy: 3 + Math.random() * 6,
        s: 7 + Math.random() * 7, col: cols[Math.floor(Math.random() * cols.length)],
      }));
      let f = 0;
      function draw() {
        ctx.clearRect(0, 0, c.width, c.height);
        pts.forEach((p) => { p.x += p.vx; p.y += p.vy; ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, p.s, p.s * 0.6); });
        if (++f < 140) requestAnimationFrame(draw); else ctx.clearRect(0, 0, c.width, c.height);
      }
      draw();
    }

    function renderQr(el, url, size = 6) {
      if (typeof qrcode !== 'function') { el.textContent = url; return; }
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make(); el.innerHTML = qr.createImgTag(size, 6);
    }

    function renderLbRows(players, myId = null) {
      if (!players.length) return '<p style="color:var(--muted);font-weight:700;">等待選手得分...</p>';
      return players.map((p, i) => {
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
        const cls = (i === 0 ? 'top1 ' : i === 1 ? 'top2 ' : i === 2 ? 'top3 ' : '') + (p.id === myId ? 'me' : '');
        const av = (APP_CFG?.avatars || []).find((a) => a.id === p.avatar)?.emoji || '🫧';
        return '<div class="lb-row ' + cls + '"><div style="font-size:20px;font-weight:900;text-align:center;">' + medal + '</div>' +
          '<div><b>' + av + ' ' + esc(p.class_name) + ' ' + esc(p.student_name) + '</b>' +
          (p.combo >= 2 ? ' <span style="color:#fbbf24;font-size:12px;">🔥' + p.combo + '連勝</span>' : '') + '</div>' +
          '<div class="lb-score">' + p.score + '</div></div>';
      }).join('');
    }

    function renderPodiumHtml(players) {
      const top = [players[1], players[0], players[2]];
      const styles = ['pod2', 'pod1', 'pod3'];
      const medals = ['🥈 第2名', '🥇 第1名', '🥉 第3名'];
      return top.map((p, idx) => {
        if (!p) return '<div class="pod-col"></div>';
        const av = (APP_CFG?.avatars || []).find((a) => a.id === p.avatar)?.emoji || '🫧';
        return '<div class="pod-col"><div style="font-size:38px;">' + av + '</div>' +
          '<div style="font-weight:900;margin-bottom:4px;">' + esc(p.class_name) + ' ' + esc(p.student_name) + '</div>' +
          '<div class="pod-box ' + styles[idx] + '"><div>' + medals[idx] + '</div><div style="font-size:26px;margin-top:4px;">' + p.score + '</div></div></div>';
      }).join('');
    }

    $('btnSound').addEventListener('click', () => {
      soundOn = !soundOn; $('btnSound').textContent = soundOn ? '🔊 音效開' : '🔇 靜音';
    });

    async function init() {
      APP_CFG = await (await fetch('/api/config')).json();
      if (IS_HOST) initHost();
      else initStudent();
    }

    // ── 老師控場邏輯 ─────────────────────────────────────────
    function getAllQuestions() {
      const out = [];
      for (const g of ['low', 'mid', 'high']) {
        (APP_CFG.quizBank[g] || []).forEach((q) => {
          out.push({ ...q, gradeGroup: g, uid: g + ':' + q.id });
        });
      }
      return out;
    }

    function initHost() {
      const savedRoom = sessionStorage.getItem('wanli_host_room');
      const savedPin = sessionStorage.getItem('wanli_host_pin');
      if (savedRoom && savedPin) {
        hostPin = savedPin; hostRoom = savedRoom;
        enterHostLive(savedRoom);
      }

      $('btnHostUnlock').addEventListener('click', async () => {
        const pin = $('hostPinInput').value.trim();
        const r = await fetch('/api/admin/stats', { headers: { 'x-admin-pin': pin } });
        if (!r.ok) { $('hostPinErr').textContent = '密碼錯誤，請重新輸入。'; sfx.err(); return; }
        hostPin = pin; sessionStorage.setItem('wanli_host_pin', pin);
        $('hostPinBox').classList.add('hidden'); $('hostBuilder').classList.remove('hidden');
        renderQuestionPicker();
      });

      function renderQuestionPicker() {
        const all = getAllQuestions();
        $('qPickList').innerHTML = all.map((q, i) => {
          const gName = q.gradeGroup === 'low' ? '低' : q.gradeGroup === 'mid' ? '中' : '高';
          return '<label class="q-pick-item"><input type="checkbox" class="q-cb" data-i="' + i + '" data-g="' + q.gradeGroup + '" ' + (q.gradeGroup === 'mid' && i < 12 ? 'checked' : '') + ' />' +
            '<div><div class="qm">[' + gName + '年級｜' + esc(q.category) + ']</div><div class="qt">' + esc(q.question) + '</div></div></label>';
        }).join('');
        document.querySelectorAll('.q-cb').forEach((cb) => cb.addEventListener('change', updateSelCount));
        updateSelCount();
      }

      function updateSelCount() {
        $('selectedCount').textContent = document.querySelectorAll('.q-cb:checked').length;
      }

      document.querySelectorAll('[data-pick]').forEach((btn) => btn.addEventListener('click', () => {
        const mode = btn.dataset.pick;
        const cbs = [...document.querySelectorAll('.q-cb')];
        cbs.forEach((cb) => {
          if (mode === 'clear') cb.checked = false;
          else if (mode === 'low' || mode === 'mid' || mode === 'high') cb.checked = (cb.dataset.g === mode);
        });
        if (mode === 'rand5') {
          cbs.forEach((cb) => { cb.checked = false; });
          cbs.sort(() => Math.random() - 0.5).slice(0, 5).forEach((cb) => { cb.checked = true; });
        }
        updateSelCount();
      }));

      $('btnCreateRoom').addEventListener('click', async () => {
        const all = getAllQuestions();
        const picked = [...document.querySelectorAll('.q-cb:checked')].map((cb) => all[Number(cb.dataset.i)]);
        if (!picked.length) return alert('請至少勾選 1 道題目！');
        const res = await fetch('/api/live/rooms', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-admin-pin': hostPin },
          body: JSON.stringify({
            title: $('roomTitleInput').value.trim(),
            timeLimitSec: Number($('timeLimitInput').value) || 15,
            maxPlayers: Number($('maxPlayersInput').value) || 10,
            questions: picked,
          }),
        });
        const data = await res.json();
        if (!res.ok) return alert(data.error || '建立房間失敗');
        hostRoom = data.roomCode;
        sessionStorage.setItem('wanli_host_room', hostRoom);
        sfx.go();
        enterHostLive(hostRoom);
      });

      $('btnHostStart').addEventListener('click', () => hostControl('next'));
      $('btnRevealQ').addEventListener('click', () => hostControl('reveal'));
      $('btnHostNext').addEventListener('click', () => hostControl('next'));
      $('btnHostFinish').addEventListener('click', () => hostControl('finish'));
      $('btnNewRoom').addEventListener('click', () => {
        clearInterval(hostPoll); clearInterval(hostTimerTick);
        sessionStorage.removeItem('wanli_host_room'); location.reload();
      });
    }

    async function hostControl(action) {
      const r = await fetch('/api/live/rooms/' + hostRoom + '/control', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-admin-pin': hostPin },
        body: JSON.stringify({ action }),
      });
      if (!r.ok) { const d = await r.json(); return alert(d.error || '操作失敗'); }
      if (action === 'next') sfx.go();
      if (action === 'finish') { sfx.win(); confetti(); }
      pollHostState();
    }

    function enterHostLive(code) {
      $('hostSetup').classList.add('hidden');
      $('hostLive').classList.remove('hidden');
      $('hostRoomCode').textContent = code;
      const joinUrl = window.location.origin + '/live?room=' + code;
      renderQr($('hostQrBox'), joinUrl, 6);
      $('hostJoinUrl').textContent = joinUrl;
      pollHostState();
      clearInterval(hostPoll);
      hostPoll = setInterval(pollHostState, 1000);
    }

    async function pollHostState() {
      if (!hostRoom) return;
      const res = await fetch('/api/live/rooms/' + hostRoom + '/state?host=1', { headers: { 'x-admin-pin': hostPin } });
      if (!res.ok) return;
      const d = await res.json();
      $('hostPlayerCount').textContent = d.players.length;
      $('hostMaxPlayers').textContent = d.maxPlayers;
      $('hostLeaderboard').innerHTML = renderLbRows(d.players);
      const ansSet = new Set(d.answeredPlayerIds || []);
      $('hostRoster').innerHTML = d.players.map((p) => {
        const av = (APP_CFG?.avatars || []).find((a) => a.id === p.avatar)?.emoji || '🫧';
        return '<div class="p-chip ' + (ansSet.has(p.id) ? 'answered' : '') + '"><span style="font-size:24px;">' + av + '</span><div><div style="font-size:13px;">' + esc(p.student_name) + '</div><div style="font-size:11px;color:var(--muted);">' + esc(p.class_name) + '</div></div></div>';
      }).join('');

      const stMap = { lobby: '等待學生加入中', question: '⚡ 搶答進行中！', leaderboard: '📊 本題結算與排行榜', finished: '🏆 比賽結束！' };
      $('hostStatusPill').textContent = stMap[d.status] || d.status;
      $('hostLobbyPanel').classList.toggle('hidden', d.status !== 'lobby');
      $('hostGamePanel').classList.toggle('hidden', d.status === 'lobby');

      if (d.status !== 'lobby' && d.currentQuestion) {
        $('hostQLabel').textContent = '第 ' + (d.currentQIndex + 1) + ' / ' + d.totalQuestions + ' 題';
        $('hostQText').textContent = d.currentQuestion.question;
        $('hostAnsweredCount').textContent = ansSet.size;
        $('hostTotalForQ').textContent = d.players.length;
        $('btnRevealQ').classList.toggle('hidden', d.status !== 'question');
        $('btnHostNext').disabled = (d.currentQIndex >= d.totalQuestions - 1);

        // Bar chart of option counts
        const counts = d.optionCounts || [];
        const totalA = Math.max(1, counts.reduce((a, b) => a + b, 0));
        const barColors = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981'];
        $('hostBarChart').innerHTML = d.currentQuestion.options.map((opt, idx) => {
          const cnt = counts[idx] || 0;
          const pct = Math.round((cnt / totalA) * 100);
          const isAns = d.status !== 'question' && idx === d.currentQuestion.answer;
          return '<div class="bar-row"><div class="bar-track">' +
            '<div class="bar-fill" style="width:' + pct + '%;background:' + barColors[idx % 4] + ';"></div>' +
            '<span class="bar-label">' + (isAns ? '✅ ' : '') + SYMS[idx % 4] + ' ' + esc(opt) + '</span></div>' +
            '<div style="font-weight:900;text-align:right;">' + cnt + ' 人</div></div>';
        }).join('');

        // Host countdown
        if (d.status === 'question' && (hostLastStatus !== 'question' || hostLastQIdx !== d.currentQIndex)) {
          clearInterval(hostTimerTick);
          const tick = () => {
            const left = Math.max(0, d.timeLimitSec - (Date.now() - d.questionStartedAt) / 1000);
            $('hostTimer').textContent = Math.ceil(left);
            $('hostTimerBar').style.width = ((left / d.timeLimitSec) * 100) + '%';
          };
          tick();
          hostTimerTick = setInterval(tick, 200);
        }
        if (d.status !== 'question') { clearInterval(hostTimerTick); $('hostTimerBar').style.width = '0%'; }
      }
      hostLastStatus = d.status; hostLastQIdx = d.currentQIndex;
    }

    // ── 學生端邏輯 ───────────────────────────────────────────
    function initStudent() {
      const p = new URLSearchParams(window.location.search);
      const qRoom = p.get('room');
      if (qRoom) $('stuRoomInput').value = qRoom;

      $('stuClass').innerHTML = APP_CFG.classes.map((c) => '<option value="' + esc(c.value) + '">' + esc(c.label) + '</option>').join('');
      const savedName = localStorage.getItem('wanli_name'); if (savedName) $('stuName').value = savedName;

      $('stuAvatars').innerHTML = APP_CFG.avatars.map((a, i) =>
        '<div class="av-card ' + (i === 0 ? 'selected' : '') + '" data-av="' + esc(a.id) + '"><span class="e">' + a.emoji + '</span><span class="n">' + esc(a.name) + '</span></div>'
      ).join('');
      document.querySelectorAll('#stuAvatars .av-card').forEach((el) => el.addEventListener('click', () => {
        document.querySelectorAll('#stuAvatars .av-card').forEach((x) => x.classList.remove('selected'));
        el.classList.add('selected'); stuAvatar = el.dataset.av;
      }));

      $('btnStuJoin').addEventListener('click', async () => {
        const room = $('stuRoomInput').value.trim();
        const name = $('stuName').value.trim();
        const cls = $('stuClass').value;
        if (!room || !name) { $('stuJoinErr').textContent = '請輸入房號與姓名！'; sfx.err(); return; }
        localStorage.setItem('wanli_name', name);
        const res = await fetch('/api/live/rooms/' + encodeURIComponent(room) + '/join', {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ studentName: name, className: cls, avatar: stuAvatar }),
        });
        const d = await res.json();
        if (!res.ok) { $('stuJoinErr').textContent = d.error || '加入失敗'; sfx.err(); return; }
        stuRoom = d.roomCode; stuPlayerId = d.playerId;
        sfx.go();
        $('stuJoin').classList.add('hidden');
        $('stuLobby').classList.remove('hidden');
        $('stuLobbyRoom').textContent = stuRoom;
        $('stuLobbyEmoji').textContent = (APP_CFG.avatars.find((a) => a.id === stuAvatar) || {}).emoji || '🫧';
        pollStudentState();
        clearInterval(stuPoll);
        stuPoll = setInterval(pollStudentState, 1000);
      });
    }

    function showStuView(id) {
      ['stuJoin', 'stuLobby', 'stuQuestion', 'stuLeaderboard', 'stuFinished'].forEach((v) => $(v).classList.toggle('hidden', v !== id));
    }

    async function pollStudentState() {
      if (!stuRoom) return;
      const res = await fetch('/api/live/rooms/' + stuRoom + '/state?playerId=' + encodeURIComponent(stuPlayerId));
      if (!res.ok) return;
      const d = await res.json();
      const me = d.players.find((p) => p.id === stuPlayerId);
      if (me) $('stuScore').textContent = me.score;

      if (d.status === 'lobby') {
        showStuView('stuLobby');
        $('stuLobbyCount').textContent = d.players.length + '/' + d.maxPlayers;
        $('stuLobbyRoster').innerHTML = d.players.map((p) => {
          const av = (APP_CFG?.avatars || []).find((a) => a.id === p.avatar)?.emoji || '🫧';
          return '<div class="p-chip"><span style="font-size:22px;">' + av + '</span><div><div style="font-size:13px;">' + esc(p.student_name) + '</div><div style="font-size:11px;color:var(--muted);">' + esc(p.class_name) + '</div></div></div>';
        }).join('');
      } else if (d.status === 'question' && d.currentQuestion) {
        showStuView('stuQuestion');
        if (stuLastQIdx !== d.currentQIndex || stuLastStatus !== 'question') {
          stuAnsweredQ = -1; stuLocalChoice = -1;
          $('stuFeedback').classList.add('hidden');
          $('stuQLabel').textContent = '第 ' + (d.currentQIndex + 1) + ' / ' + d.totalQuestions + ' 題';
          $('stuQText').textContent = d.currentQuestion.question;
          $('stuOptions').innerHTML = d.currentQuestion.options.map((opt, idx) =>
            '<button class="b-opt c' + (idx % 4) + '" data-i="' + idx + '"><span class="sym">' + SYMS[idx % 4] + '</span><span>' + esc(opt) + '</span></button>'
          ).join('');
          document.querySelectorAll('#stuOptions .b-opt').forEach((b) => b.addEventListener('click', () => submitStuAnswer(Number(b.dataset.i), d.currentQIndex)));
          sfx.go();

          clearInterval(stuTimerTick);
          const tick = () => {
            const left = Math.max(0, d.timeLimitSec - (Date.now() - d.questionStartedAt) / 1000);
            $('stuTimer').textContent = Math.ceil(left);
            $('stuTimerBar').style.width = ((left / d.timeLimitSec) * 100) + '%';
            if (left <= 5 && left > 0 && Math.abs(left - Math.round(left)) < 0.2) sfx.tick();
          };
          tick();
          stuTimerTick = setInterval(tick, 200);
        }
      } else if (d.status === 'leaderboard') {
        clearInterval(stuTimerTick);
        showStuView('stuLeaderboard');
        if (d.currentQuestion) {
          $('stuExplainTitle').textContent = '🏆 第 ' + (d.currentQIndex + 1) + ' 題即時排行榜';
          $('stuExplainText').textContent = '正確答案：' + d.currentQuestion.options[d.currentQuestion.answer] + (d.currentQuestion.explanation ? '｜' + d.currentQuestion.explanation : '');
        }
        $('stuLbList').innerHTML = renderLbRows(d.players, stuPlayerId);
      } else if (d.status === 'finished') {
        clearInterval(stuTimerTick);
        clearInterval(stuPoll);
        showStuView('stuFinished');
        if (stuLastStatus !== 'finished') { sfx.win(); confetti(); }
        $('podiumBox').innerHTML = renderPodiumHtml(d.players);
        $('finalFullLb').innerHTML = renderLbRows(d.players, stuPlayerId);
      }

      stuLastStatus = d.status;
      stuLastQIdx = d.currentQIndex;
    }

    async function submitStuAnswer(choiceIdx, qIndex) {
      if (stuAnsweredQ === qIndex) return;
      stuAnsweredQ = qIndex; stuLocalChoice = choiceIdx;
      document.querySelectorAll('#stuOptions .b-opt').forEach((b, i) => {
        b.disabled = true;
        if (i === choiceIdx) b.classList.add('chosen'); else b.classList.add('dim');
      });
      const res = await fetch('/api/live/rooms/' + stuRoom + '/answer', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ playerId: stuPlayerId, qIndex, choiceIndex: choiceIdx }),
      });
      const d = await res.json();
      const fb = $('stuFeedback'); fb.classList.remove('hidden');
      if (res.ok && d.isCorrect) {
        sfx.ok(); confetti();
        fb.style.background = 'rgba(16,185,129,0.22)'; fb.style.border = '2px solid #34d399';
        fb.textContent = '🎉 答對了！+' + d.pointsEarned + ' 分！等待老師公布排行榜...';
        $('stuScore').textContent = d.totalScore;
      } else {
        sfx.err();
        fb.style.background = 'rgba(244,63,94,0.2)'; fb.style.border = '2px solid #fb7185';
        fb.textContent = '💡 差一點點！等待老師公布答案與排行榜...';
      }
    }

    init();
  </script>
</body>
</html>`;
}
