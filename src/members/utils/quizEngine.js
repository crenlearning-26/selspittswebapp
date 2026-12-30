import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

/**
 * Quiz Engine for Sels-Pitts, LLC Pro LMS
 * - 15-question pool per subject area, drawn randomly 5 at a time
 * - Answer-order rotation guaranteed not to repeat any of the last 3 rotations
 * - Running record per topic area: average score, high score, low score, attempts
 */

const ROTATION_STORAGE_PREFIX = "selspitts_answer_rotations_";
const STATS_STORAGE_PREFIX = "selspitts_topic_quiz_stats_";
const ALL_MEMBERS_STORAGE_KEY = "selspitts_all_member_progress";

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a 15-question pool for a subject area track from its 10 lessons
 * (taking up to 2 questions per lesson and capping at 15 distinct questions).
 */
export function buildSubjectQuestionPool(track) {
  if (!track || !Array.isArray(track.lessons)) return [];
  const pool = [];
  const seen = new Set();

  // Pass 1: 1st question from each of the 10 lessons
  track.lessons.forEach((lesson) => {
    const q = lesson.quiz?.[0];
    if (q && !seen.has(q.question)) {
      seen.add(q.question);
      pool.push({
        id: `${track.id}-${lesson.id}-0`,
        lessonTitle: lesson.title,
        question: q.question,
        options: [...q.options],
        correctIndex: q.correctIndex,
      });
    }
  });

  // Pass 2: 2nd question from lessons until we reach 15 questions
  for (let i = 0; i < track.lessons.length && pool.length < 15; i += 1) {
    const lesson = track.lessons[i];
    const q = lesson.quiz?.[1];
    if (q && !seen.has(q.question)) {
      seen.add(q.question);
      pool.push({
        id: `${track.id}-${lesson.id}-1`,
        lessonTitle: lesson.title,
        question: q.question,
        options: [...q.options],
        correctIndex: q.correctIndex,
      });
    }
  }

  return pool.slice(0, 15);
}

export function loadRotationHistory(userId) {
  try {
    const raw = localStorage.getItem(`${ROTATION_STORAGE_PREFIX}${userId || "guest"}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveRotationHistory(userId, history) {
  try {
    localStorage.setItem(`${ROTATION_STORAGE_PREFIX}${userId || "guest"}`, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Rotates a question's answer options so the order is never the same
 * as any of the previous 3 rotations for that question.
 */
export function rotateQuestionAnswers(question, rotationHistory) {
  const count = question.options.length;
  const indices = Array.from({ length: count }, (_, idx) => idx);
  const recentOrders = Array.isArray(rotationHistory[question.id])
    ? rotationHistory[question.id].slice(-3)
    : [];

  let chosenOrder = null;

  // Try random shuffles first
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const candidate = shuffleArray(indices);
    const key = candidate.join(",");
    if (!recentOrders.includes(key)) {
      chosenOrder = candidate;
      break;
    }
  }

  // Deterministic fallback if random attempts collided
  if (!chosenOrder) {
    const allOrders = [];
    const permute = (curr, rem) => {
      if (allOrders.length >= 24) return;
      if (rem.length === 0) {
        allOrders.push(curr);
        return;
      }
      for (let i = 0; i < rem.length; i += 1) {
        permute([...curr, rem[i]], [...rem.slice(0, i), ...rem.slice(i + 1)]);
      }
    };
    permute([], indices);
    chosenOrder =
      allOrders.find((ord) => !recentOrders.includes(ord.join(","))) || shuffleArray(indices);
  }

  const orderKey = chosenOrder.join(",");
  const nextHistory = {
    ...rotationHistory,
    [question.id]: [...recentOrders, orderKey].slice(-3),
  };

  return {
    rotatedQuestion: {
      ...question,
      options: chosenOrder.map((origIdx) => question.options[origIdx]),
      correctIndex: chosenOrder.indexOf(question.correctIndex),
    },
    nextHistory,
  };
}

/**
 * Draws 5 random questions from the 15-question pool and rotates every question's answers.
 */
export function drawFiveQuestionsWithRotation(pool, userId) {
  const selected = shuffleArray(pool).slice(0, 5);
  let history = loadRotationHistory(userId);

  const rotatedQuestions = selected.map((q) => {
    const { rotatedQuestion, nextHistory } = rotateQuestionAnswers(q, history);
    history = nextHistory;
    return rotatedQuestion;
  });

  saveRotationHistory(userId, history);
  return rotatedQuestions;
}

export function loadTopicStats(userId) {
  try {
    const raw = localStorage.getItem(`${STATS_STORAGE_PREFIX}${userId || "guest"}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordTopicQuizScore(userId, trackId, scorePct) {
  const allStats = loadTopicStats(userId);
  const prev = allStats[trackId] || {
    attempts: 0,
    totalScoreSum: 0,
    averageScore: null,
    highScore: null,
    lowScore: null,
    lastScore: null,
  };

  const attempts = prev.attempts + 1;
  const totalScoreSum = prev.totalScoreSum + scorePct;
  const averageScore = Math.round(totalScoreSum / attempts);
  const highScore = prev.highScore === null ? scorePct : Math.max(prev.highScore, scorePct);
  const lowScore = prev.lowScore === null ? scorePct : Math.min(prev.lowScore, scorePct);

  const updated = {
    ...allStats,
    [trackId]: {
      attempts,
      totalScoreSum,
      averageScore,
      highScore,
      lowScore,
      lastScore: scorePct,
    },
  };

  try {
    localStorage.setItem(`${STATS_STORAGE_PREFIX}${userId || "guest"}`, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  return updated;
}

export async function syncMemberProgress({ user, topicStats, completedLessonsCount = 0 }) {
  if (!user?.uid) return;
  let existingRole = null;
  try {
    const raw = localStorage.getItem(ALL_MEMBERS_STORAGE_KEY);
    const localMap = raw ? JSON.parse(raw) : {};
    existingRole = localMap[user.uid]?.role || null;
  } catch {
    // Ignore storage errors
  }

  const payload = {
    uid: user.uid,
    fullName: user.displayName || user.email || "Member",
    displayName: user.displayName || user.email || "Member",
    email: user.email || "—",
    role: existingRole || "Member",
    topicStats: topicStats || {},
    completedLessonsCount,
    updatedAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(ALL_MEMBERS_STORAGE_KEY);
    const localMap = raw ? JSON.parse(raw) : {};
    localMap[user.uid] = payload;
    localStorage.setItem(ALL_MEMBERS_STORAGE_KEY, JSON.stringify(localMap));
  } catch {
    // Ignore storage errors
  }

  try {
    await setDoc(doc(db, "memberProgress", user.uid), payload, { merge: true });
  } catch {
    // Firestore may not be enabled yet; local fallback remains active
  }
}

export async function updateMemberRecord(memberData) {
  if (!memberData?.uid) return;
  const payload = {
    ...memberData,
    displayName: memberData.fullName || memberData.displayName || "Member",
    updatedAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(ALL_MEMBERS_STORAGE_KEY);
    const localMap = raw ? JSON.parse(raw) : {};
    localMap[memberData.uid] = payload;
    localStorage.setItem(ALL_MEMBERS_STORAGE_KEY, JSON.stringify(localMap));
  } catch {
    // Ignore storage errors
  }

  try {
    await setDoc(doc(db, "memberProgress", memberData.uid), payload, { merge: true });
  } catch {
    // Firestore may not be enabled yet; local fallback remains active
  }
}

export async function fetchAllMemberProgress() {
  const merged = {};

  try {
    const raw = localStorage.getItem(ALL_MEMBERS_STORAGE_KEY);
    const localMap = raw ? JSON.parse(raw) : {};
    Object.assign(merged, localMap);
  } catch {
    // Ignore storage errors
  }

  try {
    const snap = await getDocs(collection(db, "memberProgress"));
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data && data.uid) {
        merged[data.uid] = data;
      }
    });
  } catch {
    // Firestore may not be enabled or rules may restrict read; return local records
  }

  return Object.values(merged);
}

export function aggregateStatsAcrossMembers(memberRows) {
  const trackIds = ["dna", "dot", "drug-alcohol", "non-job"];
  const aggregate = {};

  trackIds.forEach((trackId) => {
    let attempts = 0;
    let totalScoreSum = 0;
    let highScore = null;
    let lowScore = null;

    memberRows.forEach((member) => {
      const st = member?.topicStats?.[trackId];
      if (!st || !st.attempts) return;
      attempts += st.attempts;
      totalScoreSum +=
        typeof st.totalScoreSum === "number" ? st.totalScoreSum : st.averageScore * st.attempts;
      if (typeof st.highScore === "number") {
        highScore = highScore === null ? st.highScore : Math.max(highScore, st.highScore);
      }
      if (typeof st.lowScore === "number") {
        lowScore = lowScore === null ? st.lowScore : Math.min(lowScore, st.lowScore);
      }
    });

    aggregate[trackId] = {
      attempts,
      averageScore: attempts > 0 ? Math.round(totalScoreSum / attempts) : null,
      highScore,
      lowScore,
    };
  });

  return aggregate;
}
