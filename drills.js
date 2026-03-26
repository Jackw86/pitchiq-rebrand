/*
  PitchIQ · drills.js
  Wires the drills/quiz screen to the question bank.
  Handles question rendering, answer selection, scoring, and completion.
*/

import { getRandomQuestions } from './data-questions.js';
import { getDailyDrill }      from './data-drills.js';

let session = {
  questions:  [],
  current:    0,
  correct:    0,
  answered:   false,
};

function renderQuestion() {
  const q        = session.questions[session.current];
  const total    = session.questions.length;
  const progress = Math.round(((session.current) / total) * 100);

  const qEl      = document.getElementById('drill-question');
  const answersEl= document.getElementById('drill-answers');
  const progBar  = document.getElementById('drill-progress-bar');
  const progLabel= document.getElementById('drill-progress-label');

  if (!qEl || !answersEl || !q) return;

  session.answered = false;

  if (qEl)       qEl.textContent  = q.q;
  if (progLabel) progLabel.textContent = `${session.current + 1} / ${total}`;
  if (progBar) {
    gsap.to(progBar, { width: progress + '%', duration: 0.5, ease: 'power2.out' });
  }

  // Clear and rebuild answer cards
  answersEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const card = document.createElement('div');
    card.className   = 'answer-card';
    card.dataset.answer = i;
    card.textContent = opt;
    card.addEventListener('click', () => selectAnswer(i, q.ans, q.xp));
    answersEl.appendChild(card);
  });

  // Show drill card, hide feedback
  const drillCard = document.getElementById('drill-card');
  const feedback  = document.getElementById('drill-feedback');
  if (drillCard) drillCard.style.display = '';
  if (feedback)  feedback.classList.add('hidden');
}

function selectAnswer(chosen, correct, xpReward) {
  if (session.answered) return;
  session.answered = true;

  const isCorrect  = chosen === correct;
  const answersEl  = document.getElementById('drill-answers');
  const cards      = answersEl ? answersEl.querySelectorAll('.answer-card') : [];

  if (isCorrect) session.correct++;

  cards.forEach((card, i) => {
    card.style.pointerEvents = 'none';
    if (i === correct) card.classList.add('correct');
    else if (i === chosen && !isCorrect) card.classList.add('wrong');
  });

  // Use window.markAnswerCard for flash animation
  if (window.markAnswerCard && cards[chosen]) {
    window.markAnswerCard(cards[chosen], isCorrect);
  }

  // Haptics
  if (navigator.vibrate) navigator.vibrate(isCorrect ? [10, 50, 10] : [30]);

  // Show feedback panel
  setTimeout(() => showFeedback(isCorrect, xpReward), 400);
}

function showFeedback(isCorrect, xpReward) {
  const feedback    = document.getElementById('drill-feedback');
  const iconEl      = document.getElementById('drill-feedback-icon');
  const msgEl       = document.getElementById('drill-feedback-msg');
  const detailEl    = document.getElementById('drill-feedback-detail');
  const nextBtn     = document.getElementById('btn-drill-next');
  const drillCard   = document.getElementById('drill-card');

  if (!feedback) return;

  if (drillCard) drillCard.style.display = 'none';
  feedback.classList.remove('hidden');

  const q = session.questions[session.current];

  if (iconEl) {
    iconEl.innerHTML = isCorrect
      ? `<svg class="icon" width="48" height="48" viewBox="0 0 24 24" stroke-width="1.7" style="stroke:var(--c-cyan);margin:0 auto;display:block;"><circle cx="12" cy="12" r="10" stroke-width="1.4" opacity="0.4"/><polyline points="7,12.5 10.5,16 17,9"/></svg>`
      : `<svg class="icon" width="48" height="48" viewBox="0 0 24 24" stroke-width="1.7" style="stroke:#ff4060;margin:0 auto;display:block;"><circle cx="12" cy="12" r="10" stroke-width="1.4" opacity="0.4"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`;
  }

  if (msgEl) msgEl.textContent = isCorrect ? 'Correct!' : 'Not quite…';
  if (detailEl) {
    detailEl.textContent = isCorrect
      ? `+${xpReward} XP · Keep going!`
      : `The answer was: ${q.opts[q.ans]}`;
  }

  if (isCorrect && window.coreAPI) window.coreAPI.addXP(xpReward);

  gsap.fromTo(feedback,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
  );

  if (nextBtn) {
    nextBtn.onclick = () => {
      session.current++;
      if (session.current < session.questions.length) {
        renderQuestion();
      } else {
        endSession();
      }
    };
  }
}

function endSession() {
  const total   = session.questions.length;
  const correct = session.correct;
  const pct     = Math.round((correct / total) * 100);
  const xp      = session.questions.reduce((sum, q) => sum + (session.correct > 0 ? q.xp : 0), 0);

  if (window.coreAPI) window.coreAPI.completeDrill(correct, total);

  const scoreEl = document.getElementById('quiz-result-score');
  const xpEl    = document.getElementById('quiz-result-xp');
  const sumEl   = document.getElementById('quiz-result-summary');

  if (scoreEl) scoreEl.textContent = `${correct}/${total}`;
  if (xpEl)   xpEl.textContent    = `+${correct * 8} XP`;
  if (sumEl) {
    sumEl.textContent = pct === 100
      ? 'Perfect score! Outstanding intelligence.'
      : pct >= 70 ? `${pct}% accuracy — great work!`
      : `${pct}% — review the categories you missed.`;
  }

  if (window.pitchIQTransition) window.pitchIQTransition('screen-quiz-result');
  if (correct === total && window.launchConfetti) window.launchConfetti(50);
}

function startSession(count = 10, category = null) {
  session = {
    questions: getRandomQuestions(count, category),
    current:   0,
    correct:   0,
    answered:  false,
  };
  renderQuestion();
  if (window.pitchIQTransition) window.pitchIQTransition('screen-drills');
}

// ── Wire up hub card click ──
document.addEventListener('DOMContentLoaded', () => {
  const dailyCard  = document.getElementById('card-daily-challenge');
  const drillCard  = document.getElementById('card-todays-drill');

  if (dailyCard) {
    dailyCard.addEventListener('click', () => startSession(10));
  }
  if (drillCard) {
    const pos = window.__pitchIQ_position || 'DEFAULT';
    drillCard.addEventListener('click', () => startSession(8));
  }
});

export { startSession };
