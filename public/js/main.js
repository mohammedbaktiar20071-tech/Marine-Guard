const questions = [
  { prompt: 'Why are seagrass meadows important?', options: ['They provide habitat and store carbon', 'They make seawater freshwater', 'They prevent all storms'], answer: 0, explanation: 'Correct. Seagrass beds support marine life, store carbon, and help stabilize sediments.' },
  { prompt: 'What is one purpose of a marine protected area?', options: ['To remove all marine life', 'To support conservation and ecosystem recovery', 'To guarantee every activity is allowed'], answer: 1, explanation: 'Correct. Protected areas are designed to conserve nature; specific rules depend on the official local plan.' },
  { prompt: 'Where should you check location-specific marine rules?', options: ['An illustrative app diagram', 'A random social media post', 'The relevant official authority'], answer: 2, explanation: 'Correct. Always use current information from the relevant official authority for local rules and safety.' },
];

let current = 0;
let score = 0;
let answered = false;
const $ = (id) => document.getElementById(id);

function renderQuestion() {
  const q = questions[current];
  answered = false;
  $('question-count').textContent = `QUESTION ${current + 1} OF ${questions.length}`;
  $('score-label').textContent = `SCORE: ${score}`;
  $('progress-fill').style.width = `${((current + 1) / questions.length) * 100}%`;
  $('question-text').textContent = q.prompt;
  $('feedback').textContent = '';
  $('next-question').disabled = true;
  $('next-question').textContent = current === questions.length - 1 ? 'See results →' : 'Next question →';
  const list = $('answer-list');
  list.replaceChildren();
  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.textContent = option;
    button.addEventListener('click', () => chooseAnswer(index, button));
    list.append(button);
  });
}

function chooseAnswer(index, selected) {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const correct = index === q.answer;
  if (correct) score += 1;
  [...$('answer-list').children].forEach((button, i) => {
    button.disabled = true;
    if (i === q.answer) button.classList.add('correct');
    else if (i === index) button.classList.add('incorrect');
  });
  $('score-label').textContent = `SCORE: ${score}`;
  $('feedback').textContent = `${correct ? 'Well done! ' : 'Not quite. '}${q.explanation}`;
  $('next-question').disabled = false;
}

$('next-question').addEventListener('click', () => {
  if (!answered) return;
  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
    return;
  }
  $('question-count').textContent = 'QUIZ COMPLETE';
  $('question-text').textContent = `You scored ${score} out of ${questions.length}.`;
  $('answer-list').replaceChildren();
  $('feedback').textContent = score === questions.length ? 'Excellent work—keep learning about ocean conservation.' : 'Great effort. Restart the quiz to practise again.';
  $('next-question').disabled = true;
  $('next-question').textContent = 'Completed';
});

$('restart-quiz').addEventListener('click', () => {
  current = 0;
  score = 0;
  renderQuestion();
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

renderQuestion();
