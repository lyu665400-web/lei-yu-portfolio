'use strict';

const evidence = [
  {id:'persian', name:'XISU Vocab: Persian', terms:['教育','学习','词库','词表','错题','波斯语','用户试用','需求拆解','产品迭代','cursor','codex','课堂','教师','作业','复习','小语种','教学','教材','多语种','分级','课程','需求分析','用户体验','验收','微信小程序'], fact:'按教材、等级和主题整理专业词库，围绕课堂作业设计学习与复练。教师看板采用示例数据，学生端经历 8 版迭代和 15 名学生试用。', ask:'教师如何把这一课布置给学生？如果接入真实班级，哪些反馈最有用？'},
  {id:'wardrobe', name:'My AI Wardrobe', terms:['agent','智能体','推荐','重规划','穿搭','偏好','react','typescript','任务卡','codex','个性化推荐','商品推荐','约束','电商','ai产品','对话','交互设计','需求分析','测试','验收'], fact:'参与双 Agent 分工和换鞋规则设计，验收聊天、推荐与规则说明页面。3 人团队迭代 7 版原型。', ask:'用户从“只换鞋”改成“适合雨天”时，哪些偏好需要再确认？'},
  {id:'kotonoha', name:'ことのは', terms:['教育','学习','知识库','知识','检索','coze','答疑','日语','n1','题库','判分','文化','影视','网络表达','本地化','国际化','语言学习','内容运营','语境','跟读','语音','课堂','agent','智能体','大模型','ai产品','教学','自然表达','听说读写','兴趣','反馈'], fact:'用 Coze 实现日语问答、练习与判分。兴趣用户可读影视和网络表达卡片，备考者有 N1 训练路径，表达练习支持回答追问和修订。', ask:'同一个语言点，如何为备考者与日剧爱好者分别设计下一步？'},
  {id:'commerce', name:'语贸云帆', terms:['跨境','多语','客服','人工接管','出海','建站','团队协作','任务卡','openspec','github','交接','am','客户经理','客户成功','客户服务','商家','出海业务','电商','国际化','本地化','对接','联调','项目管理','协调','交付'], fact:'带领 8 人团队交付出海服务原型，协调建店、商品本地化、多语客服和转人工的联调，使用示例数据演示接管。', ask:'怎样判断一条买家咨询需要转人工，接手者又需要看到什么？'},
  {id:'beauty', name:'美无定式·译美', terms:['美妆','无障碍','包容性','感官','用户研究','竞品','用户反馈','交互设计','用户体验','用户调研','体验设计','需求分析','偏好','ai产品','推荐','对话','竞品分析'], fact:'从唇色选择切入，把场合、预算和个人偏好用于比较，设计允许用户纠正建议的交互原型。', ask:'当用户说“不喜欢闪粒”，怎样解释新的推荐并保留预算限制？'}
];
const presets = ['课堂教学与日语学习','Agent 推荐与偏好','跨境客服与团队协作'];
const form = document.querySelector('#match-form');
const field = document.querySelector('#requirements');
const results = document.querySelector('#matches');
const resultStatus = document.querySelector('#match-status');

function matchRequirements(raw) {
  const query = raw.toLowerCase().normalize('NFKC');
  const ranked = evidence.map(project => ({project, found:project.terms.filter(term => term === "am" ? /(^|[^a-z])am(?=$|[^a-z])/.test(query) : query.includes(term))}))
    .filter(item => item.found.length)
    .sort((a,b) => b.found.length-a.found.length);
  results.replaceChildren();
  resultStatus.textContent = ranked.length ? '找到 ' + ranked.length + ' 个相关案例，按命中关键词数量排序。' : (raw.trim() ? '现有项目关键词没有命中。可以换一个具体能力，例如“错题”“Agent”或“用户研究”。' : '输入岗位关键词，或选择一个示例方向。');
  for(const {project,found} of ranked) {
    const item=document.createElement('article');
    item.className='match-card';
    const keywords=document.createElement('small');
    keywords.textContent=found.join(' / ');
    const heading=document.createElement('h4');
    const caseLink=document.createElement('a');
    caseLink.href='#case-'+project.id;
    caseLink.textContent=project.name+' ＋';
    heading.append(caseLink);
    const fact=document.createElement('p');fact.textContent=project.fact;
    const question=document.createElement('p');question.className='follow-up';question.textContent='面试追问 · '+project.ask;
    item.append(keywords,heading,fact,question);
    results.append(item);
  }
}
form.addEventListener('submit',event=>{event.preventDefault();matchRequirements(field.value);});
document.querySelectorAll('[data-preset]').forEach((button,i)=>button.addEventListener('click',()=>{
  field.value=presets[i];
  matchRequirements(field.value);
}));
