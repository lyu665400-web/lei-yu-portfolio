'use strict';
const content=document;
let quiz;
let shoeIndex = 0;
const words = [
  { word: 'کتاب', answers: ['水', '书', '家'], answer: '书' },
  { word: 'آب', answers: ['书', '家', '水'], answer: '水' },
  { word: 'خانه', answers: ['家', '水', '书'], answer: '家' }
];
const shoes = ['皮质乐福鞋', '低跟短靴', '轻便平底鞋'];

function quizPanel() {
  return '<section class="demo" aria-labelledby="quiz-heading"><h3 id="quiz-heading">试一轮错题复练</h3><p class="hint">机制复现 · 三个示例词。选择中文词义，答错的词会进入复练。</p><div id="quiz-board"></div></section>';
}

function resetQuiz() {
  quiz = { index: 0, review: [], reviewing: false, answered: false, feedback: '' };
  renderQuiz();
}

function renderQuiz() {
  const board = document.querySelector('#quiz-board');
  const end = quiz.index === words.length && !quiz.reviewing;
  const finished = end && quiz.review.length === 0;
  if (end) {
    board.innerHTML = '<p role="status">' + (finished ? '本轮完成，错题队列已清空。' : '三词已练完，待复练 ' + quiz.review.length + ' 词。') + '</p><button class="action" data-action="' + (finished ? 'reset-quiz' : 'review') + '">' + (finished ? '再练一轮' : '进入错题复练') + '</button>';
    return;
  }
  const item = words[quiz.reviewing ? quiz.review[0] : quiz.index];
  const label = quiz.reviewing ? '错题复练' : '词义练习 ' + (quiz.index + 1) + ' / ' + words.length;
  board.innerHTML = '<small>' + label + '　·　待复练 ' + quiz.review.length + ' 词</small><strong class="quiz-word" lang="fa" dir="rtl">' + item.word + '</strong><div class="quiz-options">' + item.answers.map(value => '<button data-answer="' + value + '"' + (quiz.answered ? ' disabled' : '') + '>' + value + '</button>').join('') + '</div><p class="status" role="status">' + quiz.feedback + '</p>' + (quiz.answered ? '<button class="action" data-action="next-word">继续</button>' : '');
}

function answerQuiz(value) {
  if (quiz.answered) return;
  const current = quiz.reviewing ? quiz.review[0] : quiz.index;
  const correct = words[current].answer === value;
  quiz.answered = true;
  quiz.correct = correct;
  if (!correct && !quiz.review.includes(current)) quiz.review.push(current);
  quiz.feedback = correct ? (quiz.reviewing ? '答对了。继续后，这个词将移出错题。' : '答对了。这个词已完成。') : '正确词义是“' + words[current].answer + '”。这个词已保留在错题中。';
  renderQuiz();
  content.querySelector('[data-action="next-word"]').focus({preventScroll:true});
}

function advanceQuiz() {
  if (!quiz.answered) return;
  if (quiz.reviewing) {
    const current = quiz.review.shift();
    if (!quiz.correct) quiz.review.push(current);
    if (!quiz.review.length) quiz.reviewing = false;
  } else quiz.index += 1;
  quiz.answered = false;
  quiz.feedback = '';
  renderQuiz();
  focusQuiz();
}

function focusQuiz() {
  document.querySelector('#quiz-board button')?.focus({preventScroll:true});
}

function wardrobePanel() {
  return '<section class="demo rose"><h3>试一试，只换鞋</h3><p class="hint">这套通勤装只想换鞋。试试换一双，看看其他三件会不会变。</p><div class="outfit">' + [['外套','西装外套'],['上衣','素色衬衫'],['下装','直筒长裤'],['鞋履',shoes[0]]].map(([category,piece],i) => '<div class="piece"><small>'+category+'</small><strong>'+piece+'</strong><em>'+(i===3?'可重选':'已保留')+'</em></div>').join('') + '</div><p class="status" id="outfit-status" role="status">当前搭配已选好。</p><button class="action" data-action="swap">只换一双鞋</button> <button data-action="reset-outfit">恢复原搭配</button></section>';
}

function updateOutfit(reset) {
  shoeIndex = reset ? 0 : (shoeIndex + 1) % shoes.length;
  const piece = content.querySelector('.piece:last-child');
  piece.classList.toggle('changed', !reset);
  piece.querySelector('strong').textContent = shoes[shoeIndex];
  piece.querySelector('em').textContent = reset ? '可重选' : '本次重选';
  document.querySelector('#outfit-status').textContent = reset ? '已恢复原搭配。' : '仅鞋履更新为' + shoes[shoeIndex] + '。外套、上衣和下装保持原选。';
}

content.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.answer) return answerQuiz(button.dataset.answer);
  switch (button.dataset.action) {
    case 'next-word': advanceQuiz(); break;
    case 'review': quiz.reviewing = true; renderQuiz(); focusQuiz(); break;
    case 'reset-quiz': resetQuiz(); focusQuiz(); break;
    case 'swap': updateOutfit(false); break;
    case 'reset-outfit': updateOutfit(true); break;
  }
});

resetQuiz();
const links=[...document.querySelectorAll('.chapters a')],bar=document.querySelector('.chapters');
function track(){const y=Math.min(190,innerHeight*.28);let selected;links.forEach(l=>{const r=document.querySelector(l.hash).getBoundingClientRect();if(r.top<=y&&r.bottom>y)selected=l});
 links.forEach(l=>{if(l===selected)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});
 document.body.classList.toggle('reading',scrollY>650);bar.classList.toggle('visible',document.querySelector('#case-persian').getBoundingClientRect().top<=50 && document.querySelector('#presentations').getBoundingClientRect().top>52);
}
track();addEventListener('scroll',track,{passive:true});addEventListener('resize',track);
