export type NavigationItem = { label: string; target: 'about' | 'works' | 'contact' }
export type Capability = { index: string; title: string; description: string; coordinate: string }
export type Work = { id: string; index: string; title: string; subtitle: string; type: string; year: string; details: string }
export type SocialLink = { label: string; value: string; href?: string }
export type PortfolioContent = {
  navigation: NavigationItem[]
  hero: { name: string; role: string; statement: string }
  about: { heading: string; paragraphs: string[]; capabilities: Capability[] }
  works: Work[]
  contact: { heading: string; intro: string; email: string; isDemo: boolean; socials: SocialLink[] }
}

export const portfolioContent: PortfolioContent = {
  navigation: [
    { label: '关于', target: 'about' },
    { label: '作品', target: 'works' },
    { label: '联系', target: 'contact' },
  ],
  hero: {
    name: '欧阳修',
    role: '独立创作者 / 文史研究者',
    statement: '以文字记录时代，以研究连接过去与未来。',
  },
  about: {
    heading: '在文字与时代之间，寻找新的连接。',
    paragraphs: [
      '欧阳修（号醉翁、六一居士），北宋文学家与史学家。这个主页以现代独立创作者的视角，重新组织他的创作身份。',
      '从诗文、史学到金石考据，他相信文字不只是表达的工具，也是理解世界、重构意义的方法。',
      '在持续的阅读、写作与田野中，让古典传统回应当下，让知识回到公共生活。',
    ],
    capabilities: [
      { index: '01', title: '文学创作', description: '诗文、散文与评论写作，在语言中安放思想与情感。', coordinate: 'N 34.7570°  E 113.6654°' },
      { index: '02', title: '史学研究', description: '聚焦历史文本与问题意识，重建脉络，辨析因果。', coordinate: 'N 36.1627°  E 117.1201°' },
      { index: '03', title: '金石考据', description: '以金石与文献互证，考订源流，守护历史细节。', coordinate: 'N 30.2741°  E 120.1551°' },
      { index: '04', title: '文化策展', description: '从研究到呈现，让古典知识参与当代对话。', coordinate: 'N 31.2304°  E 121.4737°' },
    ],
  },
  works: [
    { id: 'zuiwengtingji', index: '01', title: '醉翁亭记', subtitle: '山水叙事与公共文化写作', type: '散文 · 文化书写', year: '1046', details: '山水并非背景，而是人与地方共同生成的公共叙事。作品以“乐”为线索，让宴饮、风景与民生彼此照见。' },
    { id: 'qiushengfu', index: '02', title: '秋声赋', subtitle: '声音、季节与生命意识的文学实验', type: '辞赋 · 文学实验', year: '1062', details: '从一阵不可见的秋声出发，以听觉推动想象，在草木摇落与人生忧思之间建立细密的精神回响。' },
    { id: 'xinwudaishi', index: '03', title: '新五代史', subtitle: '以史家视角重构时代记忆', type: '史学 · 纪传体', year: '1053', details: '以义例组织人物与事件，在纷乱时代中辨识制度、选择与命运，探索历史叙事的道德尺度。' },
  ],
  contact: {
    heading: '让旧的文字，参与新的表达。',
    intro: '如需交流、合作或分享想法，可以通过以下方式联系。',
    email: 'hello@ouyangxiu.example',
    isDemo: true,
    socials: [
      { label: 'GitHub', value: '@ouyangxiu', href: 'https://github.com/' },
      { label: '微博', value: '@六一居士', href: 'https://weibo.com/' },
      { label: '微信', value: 'ouyangxiu-demo' },
    ],
  },
}
