const storyChapters = [
  {
    id: 1,
    title: '第一章·南海龙宫',
    content: '在天与海交接的遥远尽头……九太子天生异相，龙头龟身，被民间称为“镇宅四灵”之首。',
    unlockCode: 'JIUTAIZI-01',
    unlocked: false
  },
  {
    id: 2,
    title: '第二章·跃入洱海',
    content: '龙宫岁月沉寂……他跃入碧波万顷的洱海，以脊背托举大地，苍山为之拔起，洱海为之安澜。',
    unlockCode: 'JIUTAIZI-02',
    unlocked: false
  },
  {
    id: 3,
    title: '第三章·化身防震神',
    content: '白族先民发现……只要九太子稳稳驮住大地，便能消弭灾劫，于是尊其为防震神，香火不绝。',
    unlockCode: 'JIUTAIZI-03',
    unlocked: false
  },
  {
    id: 4,
    title: '第四章·镇守四方',
    content: '观音菩萨命其元神一分为五，五方镇神镇守苍洱四极，从此地脉安稳，万世太平。',
    unlockCode: 'JIUTAIZI-04',
    unlocked: false
  },
  {
    id: 5,
    title: '终章·永远的守护者',
    content: '每年三月街，白族百姓祭祀九太子……只要他在，苍山洱海便永远安宁。',
    unlockCode: 'JIUTAIZI-05',
    unlocked: false
  }
];

function loadStories() {
  const saved = localStorage.getItem('unlockedStories');
  if (saved) {
    const unlockedIds = JSON.parse(saved);
    storyChapters.forEach(ch => {
      ch.unlocked = unlockedIds.includes(ch.id);
    });
  }
}

function saveUnlockedStory(storyId) {
  let unlockedIds = JSON.parse(localStorage.getItem('unlockedStories') || '[]');
  if (!unlockedIds.includes(storyId)) {
    unlockedIds.push(storyId);
    localStorage.setItem('unlockedStories', JSON.stringify(unlockedIds));
  }
  storyChapters.find(c => c.id === storyId).unlocked = true;
}

loadStories();