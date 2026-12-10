'use strict';

const projects = {
  persian: {
    name: 'XISU Vocab: Persian', role: '产品负责人', date: '2025.11 — 至今',
    question: '答错的词，怎样重新回到下一轮练习？',
    metrics: [['约 8,889', '条词汇'], ['180', '个词表'], ['8', '个版本'], ['15', '名试用学生']],
    context: '教师提出了词汇教学需求。词库足够大以后，学生仍然需要知道此刻练哪一题、上次错在哪里，以及什么时候可以结束复习。',
    decision: '我把教师需求拆成开发任务和验收点，用结构化 Prompt 驱动 Cursor 与 Codex 协作。界面从堆叠题型改为每次只呈现一题，把作答结果直接连到错题记录和分类复练。',
    flow: ['选择词表', '单题作答', '错题归类', '答对移除'],
    result: '完成词库、四类练习和本地进度统计，组织 15 名学生试用。波斯语智能教学创新团队获教师人工智能应用能力大赛一等奖。',
    source: '项目规模、角色、试用与奖项来自 11 月 19 日简历定稿。下方三词为作品集编写的交互示例。'
  },
  wardrobe: {
    name: 'My AI Wardrobe', role: 'A2A 智航队成员 · 产品方案与 Demo', date: '2026.08',
    question: '用户只想换鞋，为什么要重做整套搭配？',
    metrics: [['2', '个 Agent 角色'], ['3', '人团队'], ['7', '版 Demo']],
    context: '通勤穿搭已经选好，用户只对鞋不满意。重新生成整套方案，会丢掉她刚刚做出的另外三个选择。',
    decision: '我参与设计消费者 Agent 与品牌 Agent 的分工。前者整理用户确认过的任务偏好，后者按约束组织搭配。调整时把已认可的三件固定下来，将重选范围收窄到鞋。',
    flow: ['确认偏好', '生成搭配', '指定换鞋', '保留其余三件'],
    result: '我用任务卡驱动 Codex 辅助开发 React / TypeScript 原型，验收聊天、推荐与机制说明三个路由。团队完成七版 Demo，获 2026 AI 先锋未来人才大赛优秀战队。',
    source: '角色与成果来自简历定稿。截图、演示入口及限定通勤换鞋场景来自 A2A 智航队 40 强赛方案。'
  },
  kotonoha: {
    name: 'ことのは', role: '产品设计与搭建', date: '2026.11',
    question: '解释完一个 N1 知识点，学习者下一步做什么？',
    metrics: [['82', '份知识正文'], ['7,741', '条来源记录']],
    context: '一次日语答疑可以给出解释，却很难单靠一段解释判断学习者是否掌握。这个应用把检索、解释和练习放在同一条路径上。',
    decision: '我用 Coze 搭建应用，整理知识正文与来源记录，让模型负责基于资料答疑，再把知识点接入题库匹配和程序判分。答错后可以进入复盘。',
    flow: ['资料检索', '模型答疑', '题库匹配', '程序判分'],
    result: '围绕诊断、专项训练与文化表达设计路径，接入日本百景及“用日语讲中国”，完成应用部署、产品文档与参赛展示。',
    source: '项目规模、工作流和交付范围来自 11 月 19 日简历定稿。'
  },
  commerce: {
    name: '语贸云帆', role: '项目负责人', date: '2026.05 — 2026.06',
    question: '八个人如何把跨境服务交成一个完整 Demo？',
    metrics: [['8', '人团队'], ['4', '个业务模块'], ['铜奖', '创新大赛校赛']],
    context: '从商家建店到回答海外买家的提问，商品信息和客服上下文需要在不同模块之间交接。',
    decision: '我把范围拆为建店、商品本地化、多语客服和人工接管四块，用 OpenSpec 任务卡写清任务边界，用工作流 Skill 约定交接方式，协调 Codex 实现、Cursor 验收与 GitHub 交接。',
    flow: ['建店', '商品本地化', '多语客服', '人工接管'],
    result: '统筹八人团队完成平台 Demo，获中国国际大学生创新大赛（2026）校赛铜奖。',
    source: '团队规模、模块、协作方式与获奖记录来自 11 月 19 日简历定稿。'
  },
  beauty: {
    name: '美无定式·译美', role: '项目负责人', date: '2026.10',
    question: '当感官或身体条件不同，如何保留选择和纠正的空间？',
    metrics: [['用户研究', '需求与障碍'], ['Demo', '交互原型'], ['演示视频', '参赛材料']],
    context: '感官和身体条件会影响美妆信息的获取与操作。项目从这些具体障碍入手，研究人们怎样理解建议、做出选择、表达反馈。',
    decision: '我开展用户、竞品与技术研究，将需求整理为三种交互动作：获得知识支持、自主选择、根据反馈纠正。',
    flow: ['理解建议', '自主选择', '反馈纠正'],
    result: '完成美妆交互 Demo、演示视频及欧莱雅美妆科技黑客松参赛交付。',
    source: '研究、设计和参赛交付范围来自 11 月 19 日简历定稿。'
  }
};

const dialog = document.querySelector('#case-dialog');
const content = document.querySelector('#case-content');
const caseIds = Object.keys(projects);
let activeCase = '';
let opener;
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
  return '<section class="demo rose"><h3>试一次局部重规划</h3><p class="hint">机制复现 · 本地示例搭配。调整鞋款，观察其余三件的状态。</p><div class="outfit">' + [['外套','西装外套'],['上衣','素色衬衫'],['下装','直筒长裤'],['鞋履',shoes[0]]].map(([category,piece],i) => '<div class="piece"><small>'+category+'</small><strong>'+piece+'</strong><em>'+(i===3?'可重选':'已保留')+'</em></div>').join('') + '</div><p class="status" id="outfit-status" role="status">当前搭配已选好。</p><button class="action" data-action="swap">只换一双鞋</button> <button data-action="reset-outfit">恢复原搭配</button></section>';
}

function updateOutfit(reset) {
  shoeIndex = reset ? 0 : (shoeIndex + 1) % shoes.length;
  const piece = content.querySelector('.piece:last-child');
  piece.classList.toggle('changed', !reset);
  piece.querySelector('strong').textContent = shoes[shoeIndex];
  piece.querySelector('em').textContent = reset ? '可重选' : '本次重选';
  document.querySelector('#outfit-status').textContent = reset ? '已恢复原搭配。' : '仅鞋履更新为' + shoes[shoeIndex] + '。外套、上衣和下装保持原选。';
}

function wardrobeEvidence() {
  return '<section class="evidence"><h3>参赛原件</h3><figure><img src="assets/wardrobe-look.webp" alt="参赛原型截图，左侧为穿搭图，右侧为推荐说明"><figcaption>团队原型 · 整套推荐结果</figcaption></figure><details><summary>展开双 Agent 与局部调整截图</summary><figure><img src="assets/wardrobe-agents.webp" alt="消费者和品牌 Agent 的原型协作界面"><figcaption>团队原型 · 双 Agent 协作</figcaption></figure><figure><img src="assets/wardrobe-replan.webp" alt="只更换鞋履的局部调整界面"><figcaption>团队原型 · 局部换鞋</figcaption></figure></details><a href="https://larkcommunity.feishu.cn/minutes/obcngxlo7kd141hf41a53833" target="_blank" rel="noreferrer">团队讲解视频（飞书）</a><p class="hint">原方案给出的外部入口，访问取决于飞书权限。</p></section>';
}

function renderCase(id) {
  const p = projects[id];
  const next = caseIds[(caseIds.indexOf(id) + 1) % caseIds.length];
  content.innerHTML = '<div class="case-body"><div class="case-eyebrow">' + p.role + '　/　' + p.date + '</div><h2 id="case-title" tabindex="-1">' + p.name + '</h2><p class="case-question">' + p.question + '</p><div class="metrics">' + p.metrics.map(([value,label]) => '<div class="metric"><strong>' + value + '</strong><small>' + label + '</small></div>').join('') + '</div><h3>使用场景</h3><p>' + p.context + '</p><h3>我的产品决策</h3><p>' + p.decision + '</p><div class="flow">' + p.flow.map(step => '<span>' + step + '</span>').join('') + '</div>' + (id === 'persian' ? quizPanel() : id === 'wardrobe' ? wardrobePanel() : '') + '<h3>交付与结果</h3><p>' + p.result + '</p>' + (id === 'wardrobe' ? wardrobeEvidence() : '') + '<p class="source">' + p.source.replace('下方三词','页面中的三词') + '</p><a class="next-case" href="#case-' + next + '">下一项 · ' + projects[next].name + '</a></div>';
  const product = document.querySelector('[data-product="' + id + '"]');
  if (product) {
    const actions = document.createElement('div');
    actions.className = 'product-actions case-actions';
    const link = product.cloneNode(true);
    link.removeAttribute('data-product');
    actions.append(link);
    const note = document.createElement('small');
    note.textContent = {
      persian: '微信小程序尚未上线。此处可试练三个示例词。',
      wardrobe: '飞书参赛原型 · 通勤搭配与局部换鞋。可能需要登录飞书。',
      kotonoha: 'Coze 参赛应用 · 首次使用可选择“语言爱好者”，进入百景探索。',
      commerce: '团队比赛原型 · 可试商品上架、客服回复与人工接管，使用模拟数据。',
      beauty: '千问参赛原型 · 在新标签页打开。'
    }[id] || '';
    actions.append(note);
    content.querySelector('.case-question').after(actions);
  }
  if (id === 'beauty') {
    const film = document.querySelector('#beauty-film').content.cloneNode(true);
    content.querySelector('.case-actions').after(film);
  }
  if (id === 'persian') {
    const screens = document.querySelector('#persian-screens').content.cloneNode(true);
    content.querySelector('.case-actions').after(screens);
    resetQuiz();
  }
  shoeIndex = 0;
}

function syncCase() {
  const practice = location.hash === '#try-persian';
  const showScreens = location.hash === '#screens-persian';
  const id = practice || showScreens ? 'persian' : location.hash.replace(/^#case-/, '');
  if (Object.hasOwn(projects,id)) {
    renderCase(id);
    activeCase = id;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (practice) {
      document.querySelector('#quiz-heading').scrollIntoView({block:'start',behavior:'instant'});
      focusQuiz();
    } else if (showScreens) {
      const heading = content.querySelector('#screen-heading');
      heading.scrollIntoView({block:'start',behavior:'instant'});
      heading.focus({preventScroll:true});
    } else document.querySelector('#case-title').focus({preventScroll:true});
  } else if (dialog.open) {
    activeCase = '';
    content.querySelector('video')?.pause();
    dialog.close();
    (opener || document.querySelector('.feature')).focus({preventScroll:true});
    opener = null;
  }
}

function closeCase() {
  if (history.state?.portfolioCase) history.back();
  else {
    history.replaceState(null,'','#works');
    syncCase();
    document.querySelector('#works').scrollIntoView();
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#case-"], a[href="#try-persian"], a[href="#screens-persian"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (!activeCase) {
    opener = link;
    history.pushState({portfolioCase:true},'',link.hash);
  } else history.replaceState(history.state,'',link.hash);
  syncCase();
});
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
document.querySelector('#close-case').addEventListener('click',closeCase);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeCase();});
dialog.addEventListener('click',event=>{
  if(event.target !== dialog) return;
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) closeCase();
});
window.addEventListener('hashchange',syncCase);
syncCase();
