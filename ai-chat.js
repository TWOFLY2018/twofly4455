// ========== 本地话术库（网络失败时备用） ==========
const qaDB = [
  { keys: ['九太子','是谁','介绍'], reply: '吾乃南海龙君第九子，鳌鱼之身，镇守苍洱千万年。' },
  { keys: ['苍山','洱海','大理'], reply: '苍山十九峰如屏，洱海万顷如镜。我托举这片土地，护它永世安宁。' },
  { keys: ['银器','木雕','扎染','文创'], reply: '大理非遗三绝：寸家银器、剑川木雕、白族扎染。' },
  { keys: ['打卡','景点','去哪'], reply: '可去洱海月湿地、古城南门、苍山中和寺。' },
  { keys: ['三月街','节日'], reply: '三月街是大理千年盛会，百姓焚香祭我。' }
];

function getLocalResponse(input) {
  const text = input.toLowerCase();
  for (let item of qaDB) {
    if (item.keys.some(k => text.includes(k))) return item.reply;
  }
  return '天地玄妙，不如问我关于九太子或大理的事吧。';
}

// ========== 调用后端代理，获取 DeepSeek 回复 ==========
async function callDeepSeek(userMessage, history = []) {
  // 系统提示：设定九太子的角色
  const systemPrompt = {
    role: 'system',
    content: `你是“鳌鱼九太子”，大理苍山洱海的守护神。你说话带有古风，亲切豪爽，用“吾”“尔”等词汇，但也能让现代人听懂。你对大理风景、非遗、美食非常熟悉，可推荐文创产品。如果遇到无法回答的问题，就说“此事天机不可泄露”。`
  };
  const messages = [systemPrompt, ...history, { role: 'user', content: userMessage }];

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });

  if (!response.ok) throw new Error('API 请求失败');
  const data = await response.json();
  return data.choices[0].message.content;
}

// ========== 对外暴露的主函数 ==========
async function getAIResponse(userMessage, history = []) {
  try {
    return await callDeepSeek(userMessage, history);
  } catch (err) {
    console.warn('DeepSeek 调用失败，使用本地回复', err);
    return getLocalResponse(userMessage);
  }
}