export const journalCategories = [
  '情绪与自我',
  '关系与边界',
  '成长与选择',
  '心理书架',
] as const

export type JournalCategory = (typeof journalCategories)[number]

export interface JournalSection {
  heading?: string
  paragraphs: readonly string[]
  prompt?: string
}

export interface JournalEntry {
  slug: string
  title: string
  dek: string
  category: JournalCategory
  readingMinutes: number
  publishedAt: string
  body: readonly JournalSection[]
  shareImage: string
}

export const journalEntries: readonly JournalEntry[] = [
  {
    slug: 'when-rest-feels-unearned',
    title: '当休息似乎需要被证明',
    dek: '不用把自己累到透支，才配暂停一会儿。试着把休息从奖励，变回生活本来就需要的部分。',
    category: '情绪与自我',
    readingMinutes: 5,
    publishedAt: '2026-09-18',
    shareImage: '/assets/colorloops-logo-transparent-light.png',
    body: [
      {
        paragraphs: [
          '有时候，真正让人疲惫的不只是忙，而是停下来时那个不肯放过自己的声音：“今天做得还不够，现在休息会不会太早？”',
          '如果你也熟悉这种感觉，先不必急着纠正它。它可能曾经帮你走过一段需要用力的时间，只是现在，它仍然把每一次暂停当成了需要审批的事。',
        ],
      },
      {
        heading: '休息不是完成任务后的奖章',
        paragraphs: [
          '我们很容易把休息写进一个隐形的交换公式：先足够努力，再获得暂停的资格。但对人而言，恢复与呼吸、进食一样，是维持日常的基础，不是表现良好才能领取的奖励。',
          '你可以从一个很小的改变开始：别问“我够不够累”，改问“我现在需要什么，才能再次回到自己身边？”答案可能只是喝水、走到窗边，或把手机放远十分钟。',
        ],
        prompt: '给自己留下一个不需要解释的十分钟：此刻，什么能让身体松一点？',
      },
      {
        heading: '先停下，不等于你放弃了',
        paragraphs: [
          '暂停不会抹掉你已经做过的事，也不会证明你不够坚强。它只是在说：你不是一台只有产出时才值得被照顾的机器。',
        ],
      },
    ],
  },
  {
    slug: 'make-room-before-you-reply',
    title: '回复之前，先给自己留一点空位',
    dek: '没有立即回应，不等于冷漠。一段温和而清楚的边界，也可以让关系更真实。',
    category: '关系与边界',
    readingMinutes: 6,
    publishedAt: '2026-09-12',
    shareImage: '/assets/colorloops-logo-transparent-light.png',
    body: [
      {
        paragraphs: [
          '消息亮起来时，我们常常在还没有听见自己之前，就开始想象对方的失望。于是“我现在没有力气”，很快被翻译成“我让别人失望了”。',
          '边界不是把人推远，而是让两个人都有可以站稳的位置。如果你总是赶在自己之前回应，那么关系里就很难留下真实的你。',
        ],
      },
      {
        heading: '把“不”放在关系里，而不是放在对方身上',
        paragraphs: [
          '比起忽然消失，一句简短、明确的说明更容易被理解：“我看到了，但现在没有足够的精力，晚一点再回你。”它既承认了对方，也没有把自己从句子里删掉。',
          '当然，不是每次都需要提供一份完整说明。你可以回复，也可以在安全的前提下等一等。有边界的关系，才有空间让真实的亲近发生。',
        ],
        prompt: '下次想立即答应时，先问：如果我不怕对方失望，我真正想给出什么样的回应？',
      },
    ],
  },
  {
    slug: 'borrow-direction-from-today',
    title: '没有方向时，向今天借一点答案',
    dek: '人生的方向不总是被想明白的。有时，它是从一个足够小、可以完成的选择里慢慢长出来。',
    category: '成长与选择',
    readingMinutes: 5,
    publishedAt: '2026-09-06',
    shareImage: '/assets/colorloops-logo-transparent-light.png',
    body: [
      {
        paragraphs: [
          '“我到底想要什么？”当这个问题被放大到整个未来，它很容易变得重到无法回答。我们一边等待百分之百的确定，一边因为没有行动而更加怀疑自己。',
          '与其逼自己预知几年后的答案，不如把时间拉回到一天：今天什么事会让我多一点好奇？什么会让我少一点消耗？什么值得我再试一次？',
        ],
      },
      {
        heading: '把选择变成一次小型实验',
        paragraphs: [
          '一个选择不必马上被定义成“我的天命”。你可以给它一个小期限：读一篇文章、去一次线下活动、花两个晚上做一个小作品。之后只观察三件事：我是否想继续？哪里让我有精力？哪里需要调整？',
          '方向感不一定是地图。它也可以是一串逐渐清楚的偏好，是你在行动里学会识别的“更像我”与“不太像我”。',
        ],
        prompt: '不需要解决人生。今天只选一件能在二十分钟内开始的事。',
      },
    ],
  },
  {
    slug: 'books-for-a-busy-mind',
    title: '给脑内很吵的时候，一份不催促的书单',
    dek: '三个阅读方向，帮你识别想法、照顾身体，再慢慢回到此刻。',
    category: '心理书架',
    readingMinutes: 7,
    publishedAt: '2026-08-30',
    shareImage: '/assets/colorloops-logo-transparent-light.png',
    body: [
      {
        paragraphs: [
          '脑内很吵的时候，阅读不一定是为了立刻找到解法。它也可以只是借来另一种语言，替那些还说不清的感受留一个位置。',
          '这份书单不是“必读排名”，也不要求你从头读到尾。你可以按当下的需要选一个方向，翻开几页就好。',
        ],
      },
      {
        heading: '想看清“想法不等于事实”',
        paragraphs: [
          '可以从《伯恩斯新情绪疗法》中挑与自己当下状态有关的章节。它提供了识别自动化想法的练习。阅读时不必把每个表格都做完，先记下一个对你有用的提问就足够。',
        ],
      },
      {
        heading: '想听见身体正在说什么',
        paragraphs: [
          '《身体从未忘记》讨论经历如何留在身体与神经系统里。内容包含创伤主题，如果阅读让你明显不适，请允许自己停下，而不是要求自己坚持。',
        ],
      },
      {
        heading: '想在日常里练习回到当下',
        paragraphs: [
          '《正念，此刻是一枝花》更适合被慢慢翻阅。正念不意味着把脑子变空，而是发现注意力又跑走之后，不责怪地把它带回来。',
          '阅读可以帮助理解自己，但不替代个体化的专业评估或帮助。如果你的困扰持续影响生活，可以考虑联系合格的心理健康专业人员。',
        ],
        prompt: '选书时先不问“哪本最有用”，问“现在的我，有力气靠近哪一本？”',
      },
    ],
  },
] as const

export function getJournalEntry(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug)
}
