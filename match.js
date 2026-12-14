'use strict';

const evidence = [
  {id:'persian', name:'XISU Vocab: Persian', terms:['教育','学习','词库','词表','错题','波斯语','用户试用','需求拆解','产品迭代','cursor','codex','小语种','课堂','作业','教师','教材','内容接入','学习机制','产品架构','教学','课程'], fact:'接入教师建设的专业词库，拆解课堂需求与验收条件。把多题型同屏改为单题作答，串联错词记录、分类复练与答对移除。推进 8 版迭代，组织 15 名学生试用。', ask:'为什么把组句和独立拼写分开？换一个语种时，哪些规则可以沿用？'},
  {id:'wardrobe', name:'My AI Wardrobe', terms:['agent','智能体','推荐','重规划','穿搭','偏好','react','typescript','任务卡','codex','shein','a2a','商品组合','搭配','服饰','电商','购物','消费者','私人助手','授权','个性化','偏好记忆'], fact:'参与设计双智能体授权与商品组合方案，支持保留三件、只换一件。用任务卡推进 React / TypeScript 原型开发，验收聊天、推荐和协作机制说明页面。', ask:'“这双鞋太运动”是临时要求还是长期偏好？什么时候适合记住？'},
  {id:'kotonoha', name:'ことのは', terms:['教育','学习','知识库','知识','检索','coze','答疑','日语','n1','题库','判分','kotonoha','兴趣','影视','文化','表达','听说读写','课堂','跟读','语音','内容运营','智能体','语言'], fact:'用 Coze 搭建日语学伴，接入 82 份知识正文和 7,741 条来源记录。将资料检索、答疑与同考点练习、程序判分、错题复盘连接起来，兼顾跟读与文化表达。', ask:'用户从日剧台词开始，如何让他在另一个场合自己用一次？'},
  {id:'commerce', name:'语贸云帆', terms:['跨境','多语','客服','人工接管','出海','建站','团队协作','任务卡','openspec','github','交接','跨境电商','智能建店','建店','上架','商品本地化','客户经理','商家','多语言','转人工','退款','交付','联调','客户成功'], fact:'带领 8 人团队串联智能建店、商品本地化、多语客服和人工接管。用 OpenSpec 任务卡明确交付和验收条件，围绕同一商品联调上架、答疑与售后。', ask:'同一个商家的商品资料，怎样同时支持上架和客服？哪类问题要转人工？'},
  {id:'beauty', name:'美无定式·译美', terms:['美妆','无障碍','包容性','感官','用户研究','竞品','用户反馈','交互设计','唇色','选购','语音','读屏','低视力','用户体验','需求分析','对话设计','交互原型'], fact:'查阅两项视障者美妆研究，依据公开资料对比四款产品，结合技术调研设计可朗读、可追问、可纠正的唇色比较原型。', ask:'如果用户无法通过试色图比较两支口红，你会先解释哪项差异？'}
];
const presets = ['教育产品与知识检索','A2A 智能穿搭与偏好','智能建店与跨境客服'];
const form = document.querySelector('#match-form');
const field = document.querySelector('#requirements');
const results = document.querySelector('#matches');
const resultStatus = document.querySelector('#match-status');

function matchRequirements(raw) {
  const query = raw.toLowerCase().normalize('NFKC');
  const ranked = evidence.map(project => ({project, found:project.terms.filter(term => query.includes(term))}))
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
