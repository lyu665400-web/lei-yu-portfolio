'use strict';

const evidence = [
  {id:'persian', name:'XISU Vocab: Persian', terms:['教育','学习','词库','词表','错题','波斯语','用户试用','需求拆解','产品迭代','cursor','codex'], fact:'把教师需求拆成验收点，交付四类练习与错题复练，完成八版迭代、15 名学生试用。', ask:'你如何验收“答对后移除错题”，又如何验证它在学生手中好用？'},
  {id:'wardrobe', name:'My AI Wardrobe', terms:['agent','智能体','推荐','重规划','穿搭','偏好','react','typescript','任务卡','codex'], fact:'设计双 Agent 的职责与偏好约束，用任务卡验收三个原型路由，并限定局部修改的范围。', ask:'当新的偏好影响多件商品时，局部修改的边界应该划在哪里？'},
  {id:'kotonoha', name:'ことのは', terms:['教育','学习','知识库','知识','检索','coze','答疑','日语','n1','题库','判分'], fact:'在 Coze 中接入 82 份知识正文，用检索、答疑、题库匹配与程序判分连接训练路径。', ask:'哪些判断适合交给模型，哪些应该由程序完成？'},
  {id:'commerce', name:'语贸云帆', terms:['跨境','多语','客服','人工接管','出海','建站','团队协作','任务卡','openspec','github','交接'], fact:'统筹八人团队，把建店、本地化、客服、人工接管拆成独立模块，写明开发与验收交接。', ask:'如果客服模块与人工接管模块分别通过验收，怎么检查交接处的体验？'},
  {id:'beauty', name:'美无定式·译美', terms:['美妆','无障碍','包容性','感官','用户研究','竞品','用户反馈','交互设计'], fact:'从不同感官及身体条件的使用障碍出发，完成研究、交互 Demo 与演示视频。', ask:'研究中发现的哪类障碍改变了原型中的操作顺序？'}
];
const presets = ['教育产品与知识检索','Agent 推荐与偏好','跨境客服与团队协作'];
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
