const works = {
  manuscript: {
    title: '《1844》读书汇报', format: '学术汇报 · 16 页',
    intro: '用一个问题串起五段阅读。米色纸页铺陈材料，深蓝与暗红标出转折和结论。',
    slides: [
      ['中心问题','左侧提出问题，右侧以档案式书影交代阅读对象。'],
      ['五段导览','五个节点横向排开，让听众先看到整场汇报的路线。'],
      ['提出矛盾','史料图像占据左半页，短引文与追问在右侧形成停顿。'],
      ['定位原典','三组并列材料交代文本的位置，为后面的细读建立参照。'],
      ['四步推演','按编号逐层展开推理，让每一步都能回溯到上一步。'],
      ['辨析概念','将两个容易混淆的概念放到同一水平线上比较。'],
      ['检验解释','把两种解读分置在页面两边，读者可以来回比对。'],
      ['借例说明','先给出可感知的例子，再用旁注接回抽象概念。'],
      ['并置两面','两个相交的圆把一组相互依存的关系画出来。'],
      ['关系模型','将前面的推演收在一张三节点关系图里。'],
      ['同例对照','固定同一个例子，改变关系，观察解释怎样随之变化。'],
      ['检验边界','沿两条尺度分别展开，在页底汇合为一个判断。'],
      ['迁移到当下','把原典中的问题带到当代 AI 场景，检验解释力。'],
      ['回答开篇','三栏分别归纳论据，再用底部结论回应首页。'],
      ['延伸阅读','横向时间线连接后续文本，右侧留下继续追问的线索。'],
      ['讨论与出处','深色收尾页收起主线，并给出原稿的参考位置。']
    ]
  },
  kotonoha: {
    title:'小鱼 · 言の葉', format:'日语学习产品路演 · 西外火山杯铜奖 · 18 页',
    intro:'从一道 N1 题带听众走进产品。练习过程、系统实现和用户反馈依次出现，小鱼意象贯穿首尾。',
    slides:[
      ['学习旅程','题名与小鱼插画分居两侧，用同一意象贯穿后续页面。'],
      ['全篇导览','把路演铺成一条学习路线，预告五个讲述节点。'],
      ['一道真实困惑','把提问与练习并置，先交代学习者卡在哪里。'],
      ['拆开需求','三个观察逐行展开，每一行连接困惑与需要的帮助。'],
      ['机制总览','把几步学习动作组织到同一张图中，建立产品全貌。'],
      ['答疑如何有据','左列放依据，右列放解释，展示答案如何对应到材料。'],
      ['触发练习','沿一次提问向后走，呈现从理解到做题的切换。'],
      ['反馈与巩固','先看作答结果，再看下一轮如何安排练习。'],
      ['回到全貌','从单题拉回产品全貌，让演示流程与实际界面对上。'],
      ['三类入口','依据学习起点划分入口，向听众交代使用顺序。'],
      ['迁移场景','借文化情境说明如何把已经学会的内容用起来。'],
      ['对照定位','将现有学习方式放在一起比较，明确产品切入点。'],
      ['知识组织','用分组指标说明检索与练习背后的资料结构。'],
      ['两条执行路径','并列展开检索答疑与练习判分，区分两种任务。'],
      ['连接课堂','把教师、学生与学习反馈放进同一张关系图。'],
      ['用户反馈','将实际反馈集中呈现，让体验描述有可以回看的依据。'],
      ['下一步验证','从已有反馈转向待验证的问题，为下一次测试留出方向。'],
      ['回扣开篇','再次使用封面的小鱼意象，将产品流程收束到学习结果。']
    ]
  },
  beauty: {
    title:'美无定式·译美', format:'欧莱雅黑客松 · 雷雨参与的团队作品 · 6 页',
    intro:'六页从美妆选择中的障碍讲到交互方案。研究、比较与体验各占一页，最后回到使用者的选择。',
    slides:[
      ['设计命题','大标题与人物意象分列左右，先建立品牌氛围与核心问题。'],
      ['问题与依据','把调研发现与使用障碍并排呈现，交代方案从哪里来。'],
      ['比较与切入','四格对照已有做法，给新方案留出清晰的位置。'],
      ['三步体验','按理解、纠正、决定的顺序走一遍使用过程。'],
      ['服务边界','把信息来源、核验与后续交互安排在相邻模块。'],
      ['回到使用者','三条并列主题呼应封面的命题，以使用者的选择收尾。']
    ]
  }
};
const get = id => document.getElementById(id);
let activeKey, currentPage;
function navigate(key, page) {
  location.hash = page === 1 ? key : key + '/' + page;
}
function render() {
  const [route, number] = location.hash.slice(1).split('/');
  const key = Object.hasOwn(works, route) ? route : 'manuscript';
  const work = works[key];
  const page = Math.min(work.slides.length, Math.max(1, Number.parseInt(number, 10) || 1));
  if (activeKey !== key) {
    get('title').textContent = work.title;
    get('format').textContent = work.format;
    get('intro').textContent = work.intro;
    get('full-pdf').href = 'originals/' + key + '.pdf';
    get('select').replaceChildren(...work.slides.map(([name], i) => new Option((i+1) + ' · ' + name, i+1)));
    document.querySelectorAll('nav a').forEach(a => {
      if (a.hash === '#' + key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  activeKey = key;
  currentPage = page;
  const [name, caption] = work.slides[page-1];
  get('frame').src = 'frames/' + key + '-' + String(page).padStart(2,'0') + '.webp?view=full';
  const hasVideo = key === 'kotonoha' && page === 9;
  get('demo').hidden = !hasVideo;
  if (!hasVideo) get('video').pause();
  get('frame').alt = work.title + '，第 ' + page + ' 页。' + caption;
  get('name').textContent = name;
  get('caption').textContent = caption;
  get('page').textContent = page + ' / ' + work.slides.length;
  get('select').value = page;
  get('prev').disabled = page === 1;
  get('next').disabled = page === work.slides.length;
  document.title = work.title + ' · PPT 作品 · 雷雨';
}
get('prev').onclick = () => navigate(activeKey, currentPage-1);
get('next').onclick = () => navigate(activeKey, currentPage+1);
get('select').onchange = e => navigate(activeKey, Number(e.target.value));
window.addEventListener('hashchange', render);
document.addEventListener('keydown', e => {
  if (e.target.matches('select, input, textarea') || e.altKey || e.ctrlKey || e.metaKey) return;
  const next = e.key === 'ArrowLeft' ? 'prev' : e.key === 'ArrowRight' ? 'next' : '';
  if (next && !get(next).disabled) { e.preventDefault(); get(next).click(); }
});
render();
