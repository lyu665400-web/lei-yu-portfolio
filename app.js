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
const panel=document.querySelector('#case-dialog');
const reader=panel.querySelector('.reader');
const cases=[...reader.querySelectorAll('.chapter')];
const picks=[...panel.querySelectorAll('.pick')];
const projectsHome=document.getElementById('works');
let lastControl=null, lastScroll=0, current=null;
const aliasMap={'#screen-heading':'screens-persian','#persian-screens':'screens-persian','#beauty-film':'film-title','#quiz-heading':'try-persian'};
function route(hash) {
 const node=document.getElementById(aliasMap[hash]||hash.slice(1));
 const chapter=node?.closest('.chapter');
 return chapter?{node,chapter}:null;
}
function showCase(address){
 const {node,chapter}=address;
 if(!panel.open){
   lastScroll=window.scrollY;
   document.documentElement.classList.add('inspecting');
   panel.showModal();
 }
 if(current!==chapter)current?.querySelector('video')?.pause();
 current=chapter;
 cases.forEach(el=>{el.hidden=el!==chapter});
 for(const a of picks){
   if(a.hash==='#'+chapter.id)a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 }
 const title=chapter.querySelector('.lead h2');
 panel.setAttribute('aria-labelledby',title.id);
 reader.scrollTop=0;
 if(node!==chapter){
   const focusTarget=node.id==='try-persian'?node.querySelector('button:not(:disabled)'):node;
   const area=reader.getBoundingClientRect();
   const scale=area.height/reader.offsetHeight;
   reader.scrollTop=Math.max(0,(node.getBoundingClientRect().top-area.top)/scale-22);
   focusTarget?.focus({preventScroll:true});
 }else reader.focus({preventScroll:true});
}
function dismiss(){
 if(!panel.open)return;
 current?.querySelector('video')?.pause();
 current=null;
 panel.close();
 document.documentElement.classList.remove('inspecting');
 const returnTo=lastControl;
 lastControl=null;
 if(returnTo?.isConnected){
   window.scrollTo({top:lastScroll,behavior:'instant'});
   returnTo.focus({preventScroll:true});
 }else{
   projectsHome.scrollIntoView({block:'start',behavior:'instant'});
   projectsHome.querySelector('.thumb').focus({preventScroll:true});
 }
}
function closeCase(){
 if(history.state?.fromCards)history.back();
 else{history.replaceState(null,'','#works');dismiss()}
}
function navigate(hash,source=null){
 const target=route(hash);if(!target)return;
 if(!panel.open){
    lastControl=source;
    history.pushState({fromCards:true},'',hash);
 }else history.replaceState(history.state,'',hash);
 showCase(target);
}
function sync(){
 const target=route(location.hash);
 if(target)showCase(target);
 else dismiss();
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 const link=e.target.closest('a[href^="#"]');
 if(link&&route(link.hash)){
  e.preventDefault();navigate(link.hash,link);
 }else if(e.target.closest('[data-return]')){e.preventDefault();closeCase()}
});
panel.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
panel.addEventListener('click',e=>{
 if(e.target!==panel)return;
 const r=panel.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCase();
});
panel.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.closest('video,select,input,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
 e.preventDefault();
 const pos=(cases.indexOf(current)+(e.key==='ArrowRight'?1:-1)+cases.length)%cases.length;
 navigate(picks[pos].hash);
});
addEventListener('hashchange',sync);
function updateTopLink(){document.body.classList.toggle('reading',window.scrollY>650)}
addEventListener('scroll',updateTopLink,{passive:true});
updateTopLink();sync();
