export type FocusKey =
  | "career"
  | "relationship"
  | "wealth"
  | "study"
  | "health_habits"
  | "social"
  | "self_growth"
  | "general";

export type FortuneInput = {
  nickname: string;
  gender?: "female" | "male" | "other" | "unknown";
  birthDate: string;
  birthHour?: string;
  birthPlace?: string;
  focus: FocusKey;
};

export type ReportSection = {
  title: string;
  interpretation: string;
  advice: string;
};

export type FortuneReport = {
  displayName: string;
  zodiac: string;
  seasonTone: string;
  dayStem: string;
  summary: string;
  elements: Record<"wood" | "fire" | "earth" | "metal" | "water", number>;
  freeSections: ReportSection[];
  paidSections: ReportSection[];
  focusLabel: string;
  focusAdvice: string;
  disclaimer: string;
};

export const focusOptions: Array<{ value: FocusKey; label: string }> = [
  { value: "career", label: "事业" },
  { value: "relationship", label: "感情" },
  { value: "wealth", label: "财富习惯" },
  { value: "study", label: "学业" },
  { value: "health_habits", label: "健康习惯" },
  { value: "social", label: "人际关系" },
  { value: "self_growth", label: "自我成长" },
  { value: "general", label: "综合分析" }
];

const zodiacList = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
const stems = ["甲木", "乙木", "丙火", "丁火", "戊土", "己土", "庚金", "辛金", "壬水", "癸水"];

const focusCopy: Record<FocusKey, string> = {
  career: "事业上适合先明确节奏与长期方向，把优势放在可以积累的能力上。近期可以关注沟通质量、任务优先级和稳定输出。",
  relationship: "感情关系中适合多留意表达方式与边界感。温和表达真实需求，比反复试探更容易带来稳定互动。",
  wealth: "财富议题更适合从消费习惯、储蓄意识和风险边界入手。重要财务决定建议基于现实信息和专业意见判断。",
  study: "学习上适合把目标拆小，以固定节奏积累。你更容易在清晰反馈和阶段复盘中看到进步。",
  health_habits: "健康习惯方面可关注作息、饮食节制、运动频率与压力管理。本报告不做疾病判断，身体不适请咨询专业人士。",
  social: "人际关系中适合减少过度迎合，提升表达清晰度。稳定而真诚的互动，比短期热络更值得经营。",
  self_growth: "自我成长上适合把注意力放回可控制的行动。保持复盘、学习和情绪整理，会让你的内在秩序更清晰。",
  general: "综合来看，近期适合在稳定节奏中寻找调整空间。先整理目标，再选择行动，会比被情绪推着走更有帮助。"
};

export const disclaimer =
  "本报告基于中国传统民俗文化符号和内容生成逻辑整理，仅供文化体验、娱乐参考和自我观察使用，不代表确定性预测。报告不构成医疗诊断、法律意见、投资建议、心理治疗建议或任何确定性判断。请结合自身实际情况理性参考，重要决策建议咨询相应专业人士。";

export function generateFortuneReport(input: FortuneInput): FortuneReport {
  const date = input.birthDate ? new Date(`${input.birthDate}T00:00:00`) : new Date("1996-01-01T00:00:00");
  const year = Number.isNaN(date.getFullYear()) ? 1996 : date.getFullYear();
  const month = Number.isNaN(date.getMonth()) ? 0 : date.getMonth();
  const day = Number.isNaN(date.getDate()) ? 1 : date.getDate();
  const hour = input.birthHour && input.birthHour !== "unknown" ? Number(input.birthHour) : 12;

  const zodiac = zodiacList[Math.abs(year - 4) % 12];
  const dayStem = stems[Math.abs(year + month + day + hour) % stems.length];
  const seasonTone = getSeasonTone(month);
  const elements = buildElements(year, month, day, hour);
  const strongest = strongestElement(elements);
  const weakest = weakestElement(elements);
  const focusLabel = focusOptions.find((option) => option.value === input.focus)?.label ?? "综合分析";
  const displayName = input.nickname.trim() || "这位朋友";

  return {
    displayName,
    zodiac,
    seasonTone,
    dayStem,
    elements,
    focusLabel,
    focusAdvice: focusCopy[input.focus] ?? focusCopy.general,
    summary: `${displayName}的出生信息可以从生肖${zodiac}、${seasonTone}与${dayStem}倾向做文化化解读。整体气质更容易呈现${strongest.label}较活跃、${weakest.label}适合关注的结构，适合通过稳定习惯形成自己的节奏。`,
    freeSections: [
      {
        title: "基础命盘摘要",
        interpretation: `从传统民俗符号看，你的生肖对应${zodiac}，日元参考为${dayStem}，出生季节带有${seasonTone}的气息。这个组合更适合被理解为一种性格与行为模式线索。`,
        advice: "可以把这份摘要当作自我观察的入口，重点看哪些描述与你的真实经验相符。"
      },
      {
        title: "五行倾向分析",
        interpretation: `五行模拟权重中，${strongest.label}相对更突出，${weakest.label}相对较弱。这通常意味着你在某些场景中更容易自然发力，也有一些需要主动补位的习惯。`,
        advice: `建议在日常安排里加入更多${weakest.suggestion}，让节奏更平衡。`
      },
      {
        title: "性格特质分析",
        interpretation: "你倾向于在熟悉环境里逐步建立信任，一旦目标清楚，行动会更稳定。遇到不确定情况时，可能需要一点时间整理感受和判断。",
        advice: "适合用记录、复盘和阶段目标来帮助自己做决定，避免只凭一时情绪推进。"
      }
    ],
    paidSections: [
      {
        title: "八字结构详解",
        interpretation: `以年、月、日、时四组信息做轻量化文化映射，你的结构呈现出${dayStem}为核心、${seasonTone}为背景的组合。它更像一张行为倾向地图，帮助你观察自己在压力、选择和关系中的反应方式。`,
        advice: "重要选择前，可以先区分长期值得积累的事和短期情绪想推动的事，让判断更稳。"
      },
      {
        title: "五行强弱分析",
        interpretation: `当前模拟盘中，${strongest.label}较活跃，代表你在${strongest.meaning}方面更容易展现能量；${weakest.label}偏弱，提示你可以关注${weakest.meaning}的补足。`,
        advice: `建议通过${weakest.suggestion}来调和状态，不必追求极端改变，稳定的小习惯更有参考价值。`
      },
      {
        title: "性格优势与短板",
        interpretation: "你的优势在于能从体验中形成判断，也比较重视真实感。短板可能是面对复杂选择时容易反复权衡，偶尔会消耗行动力。",
        advice: "给每个重要问题设置一个决策期限，并保留复盘空间，会比无限等待更适合你。"
      },
      {
        title: "事业方向建议",
        interpretation: "事业上更适合选择能沉淀经验、持续优化、逐步建立个人信誉的方向。你不一定需要最热闹的舞台，但需要清晰的成长路径。",
        advice: "近期可以关注作品积累、沟通表达和专业边界，避免同时承诺过多任务。"
      },
      {
        title: "感情关系建议",
        interpretation: "关系中你更看重稳定感和被理解的体验。若表达不够直接，容易让对方猜测你的真实需求。",
        advice: "建议把期待说得更具体，也尊重彼此的节奏。关系的质量来自长期互动，不来自单次判断。"
      },
      {
        title: "财富习惯建议",
        interpretation: "财富议题适合从习惯而非短期结果看待。你更需要清晰预算、消费记录和风险边界，避免被临时情绪带动。",
        advice: "可以建立固定储蓄比例和大额支出冷静期。投资或重大财务安排请结合现实信息并咨询专业人士。"
      },
      {
        title: "未来一年趋势参考",
        interpretation: "未来一年更适合稳中求进。上半年可整理方向与资源，下半年适合把成熟想法推进成可见成果。",
        advice: "每季度设定一个主目标，减少无关消耗，把精力放在能产生复利的能力与关系上。"
      },
      {
        title: "专属行动建议",
        interpretation: focusCopy[input.focus] ?? focusCopy.general,
        advice: "从今天开始选择一个最小行动，例如整理计划、预约沟通、建立记录表或固定复盘时间。行动越具体，参考价值越容易落地。"
      }
    ],
    disclaimer
  };
}

function getSeasonTone(month: number) {
  if (month <= 1) return "冬水收藏";
  if (month <= 4) return "春木生发";
  if (month <= 7) return "夏火舒展";
  if (month <= 9) return "秋金收敛";
  return "冬水蓄养";
}

function buildElements(year: number, month: number, day: number, hour: number) {
  return {
    wood: 30 + ((month * 7 + day) % 40),
    fire: 28 + ((hour * 5 + month) % 42),
    earth: 32 + ((year + day) % 38),
    metal: 26 + ((year + hour) % 44),
    water: 30 + ((12 - month + day + hour) % 40)
  };
}

const elementMeta = {
  wood: { label: "木", meaning: "生长、规划与表达", suggestion: "规律学习、亲近自然、整理长期目标" },
  fire: { label: "火", meaning: "热情、表现与连接", suggestion: "适度社交、表达想法、保持运动" },
  earth: { label: "土", meaning: "稳定、承载与执行", suggestion: "建立秩序、控制节奏、做好复盘" },
  metal: { label: "金", meaning: "规则、边界与判断", suggestion: "明确边界、精简任务、练习取舍" },
  water: { label: "水", meaning: "感受、学习与流动", suggestion: "保持休息、阅读输入、给情绪留空间" }
};

function strongestElement(elements: FortuneReport["elements"]) {
  const key = Object.entries(elements).sort((a, b) => b[1] - a[1])[0][0] as keyof typeof elementMeta;
  return elementMeta[key];
}

function weakestElement(elements: FortuneReport["elements"]) {
  const key = Object.entries(elements).sort((a, b) => a[1] - b[1])[0][0] as keyof typeof elementMeta;
  return elementMeta[key];
}

export function reportToText(report: FortuneReport) {
  const sections = [...report.freeSections, ...report.paidSections]
    .map((section) => `${section.title}\n解读：${section.interpretation}\n建议：${section.advice}`)
    .join("\n\n");

  return `${report.displayName}的传统文化参考报告\n\n${report.summary}\n\n${sections}\n\n${report.disclaimer}`;
}
