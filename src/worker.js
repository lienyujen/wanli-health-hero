// 萬里國小「防疫小尖兵」Cloudflare Worker 主程式
// 提供互動闖關前端頁面與 D1 資料庫 API

import { GRADE_LABELS, AVATARS, QUIZ_BANK, VIRUS_TARGETS, SORT_CHALLENGES, getClassOptions } from './questions.js';
import { renderHtml } from './ui.js';

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...extraHeaders },
  });
}

function logEvent(level, message, meta = {}) {
  console.log(JSON.stringify({ level, message, timestamp: new Date().toISOString(), ...meta }));
}

// Constant-time string comparison for admin PIN
async function verifyAdminPin(request, env) {
  const configured = env.ADMIN_PIN;
  if (!configured) {
    return { ok: false, status: 503, error: '尚未設定管理碼（ADMIN_PIN），請先在 Cloudflare 環境變數設定。' };
  }
  const provided = request.headers.get('x-admin-pin') || '';
  const enc = new TextEncoder();
  const a = await crypto.subtle.digest('SHA-256', enc.encode(provided));
  const b = await crypto.subtle.digest('SHA-256', enc.encode(configured));
  const ab = new Uint8Array(a);
  const bb = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  if (diff !== 0 || provided.length === 0) {
    return { ok: false, status: 401, error: '管理密碼錯誤，請重新輸入。' };
  }
  return { ok: true };
}

function maskName(name) {
  const s = String(name || '').trim();
  if (s.length <= 1) return s;
  if (s.length === 2) return s[0] + '○';
  return s[0] + '○'.repeat(s.length - 2) + s[s.length - 1];
}

function sanitizeText(val, maxLen = 60) {
  return String(val || '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function csvCell(val) {
  const s = String(val ?? '');
  return `"${s.replaceAll('"', '""')}"`;
}

async function handleGetConfig(env) {
  const customRows = await env.DB.prepare(
    'SELECT id, grade_group, q_type, question, options_json, answer_index, explanation, category FROM custom_questions ORDER BY created_at DESC'
  ).all();

  const merged = {
    low: [...QUIZ_BANK.low],
    mid: [...QUIZ_BANK.mid],
    high: [...QUIZ_BANK.high],
  };

  for (const row of customRows.results || []) {
    let options = [];
    try {
      options = JSON.parse(row.options_json);
    } catch {
      continue;
    }
    const item = {
      id: `custom-${row.id}`,
      rawId: row.id,
      custom: true,
      type: row.q_type,
      category: row.category || '老師加碼題',
      question: row.question,
      options,
      answer: row.answer_index,
      explanation: row.explanation || '',
    };
    if (row.grade_group === 'all') {
      merged.low.push(item);
      merged.mid.push(item);
      merged.high.push(item);
    } else if (merged[row.grade_group]) {
      merged[row.grade_group].push(item);
    }
  }

  return json({
    schoolName: '萬里國小',
    appTitle: '防疫小尖兵',
    gradeLabels: GRADE_LABELS,
    avatars: AVATARS,
    classes: getClassOptions(),
    quizBank: merged,
    customQuestions: (customRows.results || []).map((r) => ({
      id: r.id,
      grade_group: r.grade_group,
      q_type: r.q_type,
      question: r.question,
      options: JSON.parse(r.options_json),
      answer_index: r.answer_index,
      explanation: r.explanation,
      category: r.category,
    })),
    virusTargets: VIRUS_TARGETS,
    sortChallenges: SORT_CHALLENGES,
  });
}

async function handleSubmitScore(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: '資料格式錯誤' }, 400);
  }

  const studentName = sanitizeText(body.studentName, 20);
  const className = sanitizeText(body.className, 16);
  const gradeGroup = ['low', 'mid', 'high'].includes(body.gradeGroup) ? body.gradeGroup : null;
  const avatar = AVATARS.some((a) => a.id === body.avatar) ? body.avatar : 'soap';

  if (!studentName || !className || !gradeGroup) {
    return json({ error: '請先填寫年段、班級與姓名！' }, 400);
  }

  const clampInt = (n, min, max) => {
    const v = Math.round(Number(n) || 0);
    return Math.max(min, Math.min(max, v));
  };

  const quizScore = clampInt(body.quizScore, 0, 5000);
  const virusScore = clampInt(body.virusScore, 0, 2000);
  const sortScore = clampInt(body.sortScore, 0, 1000);
  const totalScore = quizScore + virusScore + sortScore;
  const maxCombo = clampInt(body.maxCombo, 0, 50);
  const correctCount = clampInt(body.correctCount, 0, 50);
  const totalQuestions = clampInt(body.totalQuestions, 0, 50);
  const durationSec = clampInt(body.durationSec, 1, 3600);

  const id = crypto.randomUUID();
  const statements = [
    env.DB.prepare(
      `INSERT INTO scores
        (id, student_name, class_name, grade_group, avatar, quiz_score, virus_score, sort_score, total_score, max_combo, correct_count, total_questions, duration_sec)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id,
      studentName,
      className,
      gradeGroup,
      avatar,
      quizScore,
      virusScore,
      sortScore,
      totalScore,
      maxCombo,
      correctCount,
      totalQuestions,
      durationSec
    ),
  ];

  const answers = Array.isArray(body.answers) ? body.answers.slice(0, 30) : [];
  for (const ans of answers) {
    const qId = sanitizeText(ans.questionId, 60);
    const qText = sanitizeText(ans.questionText, 200);
    if (!qId || !qText) continue;
    statements.push(
      env.DB.prepare(
        `INSERT INTO answer_logs (id, score_id, grade_group, question_id, question_text, is_correct)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).bind(crypto.randomUUID(), id, gradeGroup, qId, qText, ans.isCorrect ? 1 : 0)
    );
  }

  await env.DB.batch(statements);

  // Calculate current rank in same grade group
  const rankRow = await env.DB.prepare(
    `SELECT COUNT(*) + 1 AS rank FROM scores
     WHERE grade_group = ? AND (total_score > ? OR (total_score = ? AND duration_sec < ?))`
  )
    .bind(gradeGroup, totalScore, totalScore, durationSec)
    .first();

  const totalPlayersRow = await env.DB.prepare('SELECT COUNT(*) AS cnt FROM scores WHERE grade_group = ?')
    .bind(gradeGroup)
    .first();

  logEvent('info', 'score_submitted', { id, gradeGroup, className, totalScore });

  return json({
    id,
    totalScore,
    rank: rankRow?.rank ?? 1,
    totalPlayersInGrade: totalPlayersRow?.cnt ?? 1,
  }, 201);
}

async function handleLeaderboard(url, env) {
  const grade = url.searchParams.get('grade') || 'all';
  const mask = url.searchParams.get('mask') !== '0';

  let individualStmt;
  if (['low', 'mid', 'high'].includes(grade)) {
    individualStmt = env.DB.prepare(
      `SELECT id, student_name, class_name, grade_group, avatar, quiz_score, virus_score, sort_score, total_score, max_combo, duration_sec, created_at
       FROM scores WHERE grade_group = ?
       ORDER BY total_score DESC, duration_sec ASC, created_at ASC
       LIMIT 50`
    ).bind(grade);
  } else {
    individualStmt = env.DB.prepare(
      `SELECT id, student_name, class_name, grade_group, avatar, quiz_score, virus_score, sort_score, total_score, max_combo, duration_sec, created_at
       FROM scores
       ORDER BY total_score DESC, duration_sec ASC, created_at ASC
       LIMIT 50`
    );
  }

  let classStmt;
  if (['low', 'mid', 'high'].includes(grade)) {
    classStmt = env.DB.prepare(
      `SELECT class_name, grade_group, COUNT(*) AS player_count,
              ROUND(AVG(total_score), 1) AS avg_score,
              SUM(total_score) AS sum_score,
              MAX(total_score) AS max_score
       FROM scores WHERE grade_group = ?
       GROUP BY class_name, grade_group
       ORDER BY avg_score DESC, sum_score DESC
       LIMIT 30`
    ).bind(grade);
  } else {
    classStmt = env.DB.prepare(
      `SELECT class_name, grade_group, COUNT(*) AS player_count,
              ROUND(AVG(total_score), 1) AS avg_score,
              SUM(total_score) AS sum_score,
              MAX(total_score) AS max_score
       FROM scores
       GROUP BY class_name, grade_group
       ORDER BY avg_score DESC, sum_score DESC
       LIMIT 30`
    );
  }

  const [indRes, clsRes] = await Promise.all([individualStmt.all(), classStmt.all()]);

  return json({
    grade,
    masked: mask,
    individual: (indRes.results || []).map((r, i) => ({
      rank: i + 1,
      id: r.id,
      displayName: mask ? maskName(r.student_name) : r.student_name,
      className: r.class_name,
      gradeGroup: r.grade_group,
      avatar: r.avatar,
      quizScore: r.quiz_score,
      virusScore: r.virus_score,
      sortScore: r.sort_score,
      totalScore: r.total_score,
      maxCombo: r.max_combo,
      durationSec: r.duration_sec,
      createdAt: r.created_at,
    })),
    classes: (clsRes.results || []).map((r, i) => ({
      rank: i + 1,
      className: r.class_name,
      gradeGroup: r.grade_group,
      playerCount: r.player_count,
      avgScore: r.avg_score,
      sumScore: r.sum_score,
      maxScore: r.max_score,
    })),
  });
}

async function handleAdminStats(env) {
  const [summary, byGrade, missed, recent] = await Promise.all([
    env.DB.prepare(
      `SELECT COUNT(*) AS total_plays,
              COUNT(DISTINCT class_name) AS active_classes,
              ROUND(AVG(total_score), 1) AS avg_score,
              MAX(total_score) AS max_score
       FROM scores`
    ).first(),
    env.DB.prepare(
      `SELECT grade_group, COUNT(*) AS cnt, ROUND(AVG(total_score), 1) AS avg_score
       FROM scores GROUP BY grade_group`
    ).all(),
    env.DB.prepare(
      `SELECT question_id, question_text, grade_group,
              COUNT(*) AS attempts,
              SUM(CASE WHEN is_correct = 0 THEN 1 ELSE 0 END) AS wrong_count,
              ROUND(100.0 * SUM(CASE WHEN is_correct = 0 THEN 1 ELSE 0 END) / COUNT(*), 1) AS wrong_rate
       FROM answer_logs
       GROUP BY question_id, question_text, grade_group
       HAVING attempts >= 1
       ORDER BY wrong_rate DESC, attempts DESC
       LIMIT 10`
    ).all(),
    env.DB.prepare(
      `SELECT id, student_name, class_name, grade_group, total_score, duration_sec, created_at
       FROM scores ORDER BY created_at DESC LIMIT 20`
    ).all(),
  ]);

  return json({
    summary: summary || { total_plays: 0, active_classes: 0, avg_score: 0, max_score: 0 },
    byGrade: byGrade.results || [],
    missedQuestions: missed.results || [],
    recentScores: recent.results || [],
  });
}

async function handleAdminExport(env) {
  const rows = await env.DB.prepare(
    `SELECT class_name, grade_group, student_name, total_score, quiz_score, virus_score, sort_score,
            correct_count, total_questions, max_combo, duration_sec, created_at
     FROM scores
     ORDER BY grade_group ASC, class_name ASC, total_score DESC`
  ).all();

  const header = ['班級', '年段', '姓名', '總分', '問答得分', '抓病毒得分', '排序得分', '答對題數', '總題數', '最高連勝', '花費秒數', '完成時間'];
  const lines = [header.map(csvCell).join(',')];
  for (const r of rows.results || []) {
    lines.push(
      [
        r.class_name,
        GRADE_LABELS[r.grade_group] || r.grade_group,
        r.student_name,
        r.total_score,
        r.quiz_score,
        r.virus_score,
        r.sort_score,
        r.correct_count,
        r.total_questions,
        r.max_combo,
        r.duration_sec,
        r.created_at,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  const bom = '\uFEFF';
  return new Response(bom + lines.join('\r\n'), {
    status: 200,
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': 'attachment; filename="wanli-health-hero-scores.csv"',
      'cache-control': 'no-store',
    },
  });
}

async function handleCreateQuestion(request, env) {
  const auth = await verifyAdminPin(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: '資料格式錯誤' }, 400);
  }

  const gradeGroup = ['low', 'mid', 'high', 'all'].includes(body.gradeGroup) ? body.gradeGroup : 'all';
  const qType = body.type === 'tf' ? 'tf' : 'mc';
  const question = sanitizeText(body.question, 200);
  const explanation = sanitizeText(body.explanation, 240);
  const category = sanitizeText(body.category, 30) || '老師加碼題';
  const rawOptions = Array.isArray(body.options) ? body.options.map((o) => sanitizeText(o, 80)).filter(Boolean) : [];
  const options = qType === 'tf' ? ['⭕ 正確', '❌ 錯誤'] : rawOptions;

  if (!question || options.length < 2) {
    return json({ error: '請填寫完整題目與至少兩個選項！' }, 400);
  }
  const answerIndex = Math.max(0, Math.min(options.length - 1, Number(body.answer) || 0));
  const id = crypto.randomUUID();

  await env.DB.prepare(
    `INSERT INTO custom_questions (id, grade_group, q_type, question, options_json, answer_index, explanation, category)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, gradeGroup, qType, question, JSON.stringify(options), answerIndex, explanation, category)
    .run();

  return json({ id, ok: true }, 201);
}

async function handleDeleteQuestion(request, env, id) {
  const auth = await verifyAdminPin(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);
  await env.DB.prepare('DELETE FROM custom_questions WHERE id = ?').bind(id).run();
  return json({ ok: true });
}

async function handleResetScores(request, env) {
  const auth = await verifyAdminPin(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM answer_logs'),
    env.DB.prepare('DELETE FROM scores'),
  ]);
  logEvent('info', 'scores_reset', {});
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    try {
      // API Routes
      if (pathname === '/api/config' && method === 'GET') {
        return await handleGetConfig(env);
      }
      if (pathname === '/api/scores' && method === 'POST') {
        return await handleSubmitScore(request, env);
      }
      if (pathname === '/api/leaderboard' && method === 'GET') {
        return await handleLeaderboard(url, env);
      }
      if (pathname === '/api/admin/stats' && method === 'GET') {
        const auth = await verifyAdminPin(request, env);
        if (!auth.ok) return json({ error: auth.error }, auth.status);
        return await handleAdminStats(env);
      }
      if (pathname === '/api/admin/export' && method === 'GET') {
        const auth = await verifyAdminPin(request, env);
        if (!auth.ok) return json({ error: auth.error }, auth.status);
        return await handleAdminExport(env);
      }
      if (pathname === '/api/admin/questions' && method === 'POST') {
        return await handleCreateQuestion(request, env);
      }
      if (pathname.startsWith('/api/admin/questions/') && method === 'DELETE') {
        const qId = pathname.slice('/api/admin/questions/'.length);
        return await handleDeleteQuestion(request, env, qId);
      }
      if (pathname === '/api/admin/reset' && method === 'POST') {
        return await handleResetScores(request, env);
      }
      if (pathname === '/api/health' && method === 'GET') {
        return json({ ok: true, service: 'wanli-health-hero', time: new Date().toISOString() });
      }

      // Frontend SPA routes
      if (method === 'GET' && !pathname.startsWith('/api/')) {
        const html = renderHtml(pathname === '/admin');
        return new Response(html, {
          status: 200,
          headers: {
            'content-type': 'text/html; charset=utf-8',
            'cache-control': 'no-cache',
            'x-content-type-options': 'nosniff',
          },
        });
      }

      return json({ error: 'Not Found' }, 404);
    } catch (err) {
      logEvent('error', 'unhandled_error', { path: pathname, method, error: String(err?.message || err) });
      return json({ error: '伺服器忙碌中，請稍後再試。' }, 500);
    }
  },
};
