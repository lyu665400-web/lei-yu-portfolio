'use strict';

const projects = {
  persian: {
    name: 'XISU Vocab: Persian', role: '产品负责人', date: '2025.11 — 至今',
    question: "高校小语种教学小程序｜把教材、课堂作业和课后复习连起来",
    metrics: [['约 8,889', '条词汇'], ['180', '个词表'], ['8', '个版本'], ['15', '名试用学生']],
    context: "老师按教材进度布置本课词汇，学生课后需要找到同一组词，再针对不会的部分多练几次。我的设计从双方都能指认的“这一课”开始。",
    decision: "我将专业词库按教材、等级和主题组织。跟课时按课次找词，自学时按等级或主题选词。练习页每次只出一题，答错的词按题型归类，复练答对后移出。用 Cursor 和 Codex 辅助开发，逐项验收记录和移除规则。",
    flow: ["按课选词", "学习卡片", "四类练习", "错词复练"],
    result: "整理约 8,889 条词汇、180 个词表，推进 8 版迭代，组织 15 名学生试用。波斯语智能教学创新团队获教师人工智能应用能力大赛一等奖。",
    source: "小程序开发版与参赛材料。学习进度保存在本机，教师看板使用示例数据。三词练习为作品集交互演示。",
    paths: [["教师如何布置作业", "以教材课次指定本周词表和练习范围。看板原型用完成率、高频错词和薄弱分类示范教师如何安排下一课复习。"], ["学生如何完成作业", "找到同一课，先读词卡，再逐题作答。比如认得词义却拼不出单词，就从错题本单独练拼写。"]],
    future: "下一步先验证班级作业下发与结果回收，再把词表内容和练习规则分开，逐语种适配书写方向、输入和判题。"
  },
  wardrobe: {
    name: 'My AI Wardrobe', role: 'A2A 智航队成员 · 产品方案与 Demo', date: '2026.08',
    question: "智能穿搭助手｜换一双鞋，要保留用户已经做过的选择",
    metrics: [['2', '个 Agent 角色'], ['3', '人团队'], ['7', '版 Demo']],
    context: "比赛设定了一次通勤搭配。用户认可外套、上衣和下装，只想调整鞋款。若每次都生成全套推荐，用户就得重新确认已经满意的部分。",
    decision: "我参与划分两个 Agent 的职责。消费者 Agent 整理已确认的偏好，品牌 Agent 在约束下提供候选。用户提出“只换鞋”后，其他三件保持不变。验收时同时检查搭配结果和推荐理由是否一致。",
    flow: ['确认偏好', '生成搭配', '指定换鞋', '保留其余三件'],
    result: "我把任务写成开发卡片，用 Codex 辅助完成 React / TypeScript 原型，验收聊天、推荐和规则说明页面。3 人团队迭代 7 版，获 2026 AI 先锋未来人才大赛优秀战队。",
    source: "A2A 智航队 40 强赛方案与原型截图。换鞋是比赛演示情境，页面中的搭配为本地交互示例。"
  },
  kotonoha: {
    name: "ことのは · 言の葉", role: '产品设计与搭建', date: '2026.11',
    question: "日语综合学习平台｜从 N1 备考或一段日剧出发，练到能自己表达",
    metrics: [["82", "份知识正文"], ["7,741", "条来源记录"], ["铜奖", "西外火山杯"]],
    context: "备考者想弄懂一道文法题，日剧爱好者想知道一句台词能不能对同学说。两个人需要的第一步不同，最后都要在新语境里自己用一次。",
    decision: "我用 Coze 搭建学伴“小鱼”。模型根据资料解释用法、回应追问，程序从已有题库匹配练习并判分。学习者可以核对来源、题干依据和错因，再决定复习什么。",
    flow: ["理解语境", "追问用法", "练习或表达", "根据反馈修订"],
    result: "完成应用部署、产品文档和路演。参赛版验证了文法答疑、组卷、判分与错题反馈，另展示了文化表达的回答与修订。个人项目获西外火山杯铜奖。",
    source: "参赛应用、智能体说明文档与决赛路演。N1 是目前训练内容最完整的一条路径。",
    paths: [["兴趣探索", "在“百景探索”读影视和网络用语卡片。以「エモい」为例，先看使用场合，再问“小鱼”换个听众是否自然。"], ["系统备考", "选择 N1 目标，完成诊断后练词汇、文法、读解与听解。答疑后做同考点练习，交卷查看错因，跟读时可录音回放。"], ["文化表达", "在“用日语讲中国”里选定听众，例如向日本同学介绍西安饮食。回答追问，再根据反馈改写，让对方更容易听懂。"]],
    future: "按基础和目标组织听说读写，把影视对白、流行话题与日语母语者的自然说法编入分级任务。课堂版可让学生课前听读、课上讨论、课后改写同一份材料。"
  },
  commerce: {
    name: '语贸云帆', role: '项目负责人', date: '2026.05 — 2026.06',
    question: "中小商家出海服务｜从商品上架到人工接手海外咨询",
    metrics: [['8', '人团队'], ['4', '个业务模块'], ['铜奖', '创新大赛校赛']],
    context: "商家刚为商品准备好多语种介绍，海外买家就可能追问商品细节。客服能回答哪些问题，什么时候应交给人处理？我把一次买家咨询作为串起建店和客服的演示任务。",
    decision: "我带领 8 人团队，按建店、商品本地化、多语客服、人工接管拆分工作。用 OpenSpec 任务卡明确各段要接收的信息和交付结果，协调开发与联调，再沿商家操作顺序检查页面衔接。",
    flow: ['建店', '商品本地化', '多语客服', '人工接管'],
    result: "团队交付可操作的前端原型，经 GitHub 完成交接，获中国国际大学生创新大赛（2026）校赛铜奖。",
    source: "参赛原型与工程说明。上架、回复、置信度和人工接管均使用模拟数据。",
    paths: [["试一次转人工", "从商品页进入咨询演示，查看回复和转人工提示。切换到人工处理时，观察接手者能看到哪些信息，还需要向买家确认什么。"]]
  },
  beauty: {
    name: '美无定式·译美', role: '项目负责人', date: '2026.10',
    question: "包容性美妆助手｜从一次选唇色开始，让用户比较、纠正和决定",
    metrics: [['用户研究', '需求与障碍'], ['Demo', '交互原型'], ['演示视频', '参赛材料']],
    context: "“想显得精神一点”可能对应许多唇色。预算、场合、对闪粒的偏好，以及能否看清试色图，都会影响选择。设计时，我把重点放在用户怎样说清差别、修改建议。",
    decision: "我调研使用障碍、竞品和可行技术，把用户已经确认的条件、产品资料和待确认的信息分开。只有答案会改变候选时才追问。用户纠正偏好后，重新解释候选差异，保留自己决定的空间。",
    flow: ["说明场合", "比较候选", "纠正偏好", "自主决定"],
    result: "完成唇部选择交互原型、演示视频和欧莱雅美妆科技黑客松参赛材料。",
    source: "译美产品方案、交互原型与参赛短片。选唇色为方案中的示例情境。",
    paths: [["示例 · 面试前挑唇色", "先说明面试场合和预算，再补充“不喜欢闪粒”。比较前后两次解释，看预算有没有保留、新偏好能否改变建议。"]]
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
  const paths = (p.paths || []).map(([label, text]) =>
    '<details class="route"><summary>' + label + '</summary><p>' + text + '</p></details>'
  ).join('');
  const future = p.future ? '<h3>下一步设计</h3><p>' + p.future + '</p>' : '';
  content.innerHTML = '<div class="case-body"><div class="case-eyebrow">' + p.role + '　/　' + p.date + '</div><h2 id="case-title" tabindex="-1">' + p.name + '</h2><p class="case-question">' + p.question + '</p><div class="metrics">' + p.metrics.map(([value,label]) => '<div class="metric"><strong>' + value + '</strong><small>' + label + '</small></div>').join('') + '</div><h3>使用场景</h3><p>' + p.context + '</p>' + paths + '<h3>我的产品决策</h3><p>' + p.decision + '</p><div class="flow">' + p.flow.map(step => '<span>' + step + '</span>').join('') + '</div>' + (id === 'persian' ? quizPanel() : id === 'wardrobe' ? wardrobePanel() : '') + '<h3>交付与结果</h3><p>' + p.result + '</p>' + future + (id === 'wardrobe' ? wardrobeEvidence() : '') + '<p class="source">' + p.source.replace('下方三词','页面中的三词') + '</p><a class="next-case" href="#case-' + next + '">下一项 · ' + projects[next].name + '</a></div>';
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
      beauty: '千问参赛原型 · 从唇色选择开始体验。'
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
    content.querySelector('.demo').after(screens);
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
