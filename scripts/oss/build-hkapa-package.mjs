/**
 * 香港演艺学院音乐学院本科 canonical 包生成器(Mode B, 2026-08-13)。
 *
 *   node scripts/oss/build-hkapa-package.mjs <输出路径>
 *
 * 只收 School of Music 的 Bachelor of Music (Honours) 两条官网 major offering。
 * 研究生、文凭、青少年及其他学院项目均排除；本脚本只生成 draft 包。
 */
import { writeFileSync } from "node:fs";

const OUT = process.argv[2];
if (!OUT) {
  console.error("usage: node scripts/oss/build-hkapa-package.mjs <package.json>");
  process.exit(2);
}

const SCHOOL = "hkapa";
const CHECKED = "2026-08-13";
const CYCLE = "2027/28";
const BASE = "https://www.hkapa.edu";
const URL_PROGRAM_INDEX = `${BASE}/music/study-with-us/programme`;
const URL_PROGRAM = `${BASE}/music/study-with-us/programme/bachelor-of-music-honours-degree`;
const URL_PROGRAM_ZH = `${BASE}/tch/music/study-with-us/programme/bachelor-of-music-honours-degree`;
const URL_APPLY = `${BASE}/admissions/admissions-and-application/application-procedures-for-postgraduate-undergraduate-and-post-secondary-programmes`;
const URL_ADMISSION = `${BASE}/admissions/admissions-and-application/admission-requirements/admission-requirements-undergraduate-programmes`;
const URL_MUSIC_ADMISSION = `${BASE}/music/study-with-us/admission/undergraduate-and-post-secondary`;
const URL_DEADLINES = `${BASE}/admissions/admissions-and-application/application-deadlines-for-undergraduate-and-post-secondary-programmes`;
const URL_IMPORTANT_DATES = `${BASE}/admissions/important-dates`;
const URL_FEES = `${BASE}/admissions/fees-and-scholarships/fees`;
const URL_FEES_DRAFT_SNAPSHOT = `${BASE}/page/detail/67026?draft=true`;
const URL_NONLOCAL = `${BASE}/admissions/non-local-students/definition-of-local-and-non-local-students`;
const URL_VISA = `${BASE}/admissions/non-local-students/visa-application`;
const URL_OFFICIAL_PROSPECTUS = `${BASE}/f/upload/64205/138552/15701_APA%20UGP%202025_26_V1_0927.pdf`;
const URL_DRAMA = `${BASE}/drama/study-with-us`;

const lines = (...parts) => parts.join("\n");

const TIMELINE = {
  milestones: [
    { label: "2027/28 undergraduate application period start", date: "2026-09-07" },
    { label: "Interview / audition / admissions test", date_text: "December 2026 - May 2027" },
  ],
  date_year_note: "官网 Important Dates 已公布 2027/28 开始日与遴选窗口；截至 2026-08-13，官网尚未公布 School of Music 的 2027/28 截止日。",
};

const DEADLINE_NOTES =
  "2027/28 的官网 Important Dates 已列出本科申请开始日 2026-09-07、面试/试音/入学测试为 2026 年 12 月至 2027 年 5 月；" +
  "本科截止日期页当前仍只列 2026/27 School of Music 截止日 2025-12-10(已关闭)，未列 2027/28 截止日。" +
  "依 R7 与 §6.3，application_deadline 填 null，is_current 填 false；不以旧周期日期冒充当前周期。";

const GENERAL_GAR =
  "官网一般入学资格包括完成高中阶段教育，并列出 HKDSE、认可的其他学历/考试及按国家/地区的认可资格路径。" +
  "HKDSE 路径为英语 3 级、中文 3 级、数学 2 级、公民与社会发展科 Attained、另至少一科 2 级。" +
  "认可的其他路径包括 GCE A-Level/IAL、IB、BTEC 等，具体条件按官网原表。";

const ENGLISH_CONDITIONAL =
  "国际申请人主要英语门槛：IELTS Academic 总分 5.5；TOEFL iBT 2026-01-21 起 3.5，2026-01-21 前考试 59；" +
  "官网不接受 IELTS One Skill Retake 或 TOEFL MyBest。IELTS/TOEFL 成绩须在提交申请时仍处于官网规定的两年有效期内。" +
  "官网同时列出 Gaokao/JEE 英语 100 分、HKDSE 英语 3 级、GCE/IAL、IB、SAT、ACT 等替代资格路径，均不互相外推。";

const APPLICATION_MATERIALS = [
  "一份线上本科申请（本科最多选择两个项目，但只提交一份申请）",
  "香港身份证或其他身份证明文件",
  "学术及资格证书复印件；非中文或英文文件须附经认证的英文译本",
  "按项目要求上传数字音频/视频/照片及作品集文件",
  "如参加 2026 年 HKDSE 或其他公开考试：申请日前两年内取得的学校报告/成绩单，以及/或最近一次公开考试成绩",
];

const PERFORMANCE_REPERTOIRE = {
  Keyboard: {
    official_direction_name: "Piano",
    preliminary: {
      submission: "提交自选、风格对比的作品视频",
      required_count: 3,
      unit: "works",
      requirement: "三首不同音乐风格、性格和速度的作品；DipABRSM (Performing) 曲目范围仅作为最低水平参考，也可选择同等或更高水平作品",
      memory: "所有作品须背谱",
    },
    final: "初试作品可重复；评审可只听准备作品的部分；可能测试视奏。",
  },
  Strings: {
    official_direction_name: "Violin, Viola, Cello, Double Bass, Harp, Classical Guitar",
    preliminary: {
      submission: "提交自选、风格对比的作品视频",
      required_count: 3,
      unit: "works",
      requirement: "三首不同音乐风格、性格和速度的作品；DipABRSM (Performing) 曲目范围作为水平参考，也可选择同等水平作品",
    },
    final: "初试作品可重复；不同于初试的作品可能更有利；可能测试视奏。若演奏带钢琴伴奏的作品，申请人须自备钢琴伴奏者并安排充分排练。",
  },
  Woodwind_Brass_and_Percussion: {
    official_direction_name: "Flute, Oboe, Clarinet, Bassoon, Saxophone, Horn, Trumpet, Trombone, Bass Trombone, Tuba, Euphonium, Timpani and Orchestral Percussion",
    preliminary: {
      submission: "提交自选、风格对比的作品视频",
      required_count: 3,
      unit: "works",
      requirement: "三首不同音乐风格、性格和速度的作品；DipABRSM (Performing) 曲目范围作为水平参考，也可选择同等或更高水平作品",
      percussion: "Percussion applicants 须演奏小军鼓及一种有固定音高的敲击乐器；定音鼓可选",
    },
    final: "初试作品可重复；如可能应加入至少一首不同作品；评审可只听准备作品的部分；可能测试视奏。若演奏带钢琴伴奏的作品，申请人须自备钢琴伴奏者。",
  },
  Vocal_Studies: {
    official_direction_name: "Voice",
    preliminary: {
      submission: "提交自选、风格对比的古典音乐歌曲视频",
      required_count: 3,
      unit: "art songs",
      requirement: "三首不同音乐风格、性格和速度的艺术歌曲",
      memory: "尽可能背谱演唱",
      language: "至少一首须以英语以外的欧洲语言演唱",
    },
    final: "初试作品可重复；如可能应加入至少一首不同歌曲；评审可只听准备作品的部分；可能测试视唱/视奏。若演唱带钢琴伴奏的作品，申请人须自备钢琴伴奏者。",
  },
  Chinese_Music: {
    official_direction_name: "Gaohu, Banhu, Erhu, Gehu (Cello), Bass Gehu (Double Bass), Yangqin, Liuqin, Pipa, Ruan, Sanxian, Zheng, Guqin, Dizi, Suona, Guan, Sheng, Chinese Percussion",
    preliminary: {
      submission: "提交自选、风格对比作品的视频",
      required_count: 3,
      unit: "works",
      requirement: "三首不同音乐风格、性格和速度的作品，以展示技术与音乐能力",
    },
    final: "现场无伴奏演奏；初试作品可重复，如可能应加入至少一首不同作品；评审可只听准备作品的部分；可能测试音阶、琶音和视奏。",
    language_note: "当前本科招生要求页未针对 Chinese Music 明确列出额外中文门槛；不从研究生页面或旧版材料外推。",
  },
};

const COMPOSITION_REPERTOIRE = {
  Composition: {
    official_direction_name: "Composition and Electronic Music",
    preliminary: {
      submission: "随申请上传近期作品集",
      required_count: 4,
      unit: "compositions",
      score_requirement: "所有作品须提供乐谱；记谱须清晰，并包含配器及演出说明",
      audio: "如可能，申请时一并提交作品录音",
    },
    final: {
      interview: "深入讨论作品集所体现的创作过程与作曲技艺；如申请人学习钢琴或其他键盘乐器，可能要求展示键盘能力",
      examination: [
        "配器",
        "为钢琴独奏至合奏编曲",
        "为钢琴/合奏作曲",
        "和声或对位写作",
        "分析自己或他人作品片段的创作问答",
      ],
    },
  },
};

const fields = [
  ["composition", "Composition and Electronic Music", "作曲及电子音乐", "Composition/Theory"],
  ["performance", "Performance", "演奏", "Music Performance"],
];

const degreeLevels = [["bm", "Bachelor of Music (Honours)", "音乐（荣誉）学士", "BM"]];

const programs = [
  {
    key: "composition",
    field_ref: "composition",
    official_program_name: "Bachelor of Music (Honours) Degree — Composition and Electronic Music",
    program_name_zh: "音乐（荣誉）学士（作曲及电子音乐）",
    track_or_concentration: "Composition and Electronic Music",
    degree_system: "Bachelor of Music (Honours)",
    language_of_instruction: null,
    major_declaration_requirements:
      "入学后可选：在获学院批准的前提下，Bachelor of Music (Honours) 学生可于三、四年级选择 Conducting and Cultural Leadership 作为第二专修；这是入学后的加修选项，不是入学或必过的专业申报门槛。",
  },
  {
    key: "performance",
    field_ref: "performance",
    official_program_name: "Bachelor of Music (Honours) Degree — Performance",
    program_name_zh: "音乐（荣誉）学士（演奏）",
    track_or_concentration: "Keyboard; Strings; Woodwind, Brass and Percussion; Vocal Studies; Chinese Music",
    degree_system: "Bachelor of Music (Honours)",
    language_of_instruction: null,
    major_declaration_requirements:
      "入学后可选：在获学院批准的前提下，Bachelor of Music (Honours) 学生可于三、四年级选择 Conducting and Cultural Leadership 作为第二专修；这是入学后的加修选项，不是入学或必过的专业申报门槛。",
  },
];

const offeringRef = (program) => `${SCHOOL}_${program.key}_bm`;
const slugOf = (program) => `${program.key.replace(/_/g, "-")}-bm`;

const applicationFor = (program) => ({
  program_offering_ref: offeringRef(program),
  admission_cycle: CYCLE,
  is_current: false,
  application_deadline: null,
  timeline_structured: TIMELINE,
  deadline_notes: DEADLINE_NOTES,
  application_fee: 350,
  application_fee_currency: "HKD",
  required_materials: [
    ...APPLICATION_MATERIALS,
    program.key === "composition"
      ? "Composition and Electronic Music：近期作品集（四部作品）及对应乐谱"
      : "Performance：所选专修方向的近期高质量独奏视频",
  ],
  transcript_requirements:
    "须提交学术及资格证书；如参加 2026 年公开考试，须提交申请日前两年内取得的学校报告/成绩单及/或最近一次公开考试成绩；非中文或英文文件须附经认证的英文译本。",
  recommendation_letters: null,
  resume_required: "Unknown",
  essay_required: "Unknown",
  portfolio_required: program.key === "composition" ? "Required" : "Unknown",
  english_language_tests: ["IELTS Academic", "TOEFL iBT", "National Joint College Entrance Examination (JEE/Gaokao)"],
  toefl_minimum: 3.5,
  ielts_minimum: 5.5,
  duolingo_minimum: null,
  english_waiver_policy: null,
  english_requirement_status: "Conditional",
  international_applicant_notes:
    "内地申请人按非本地学生口径处理；持学生签证/入境许可者属于非本地学生。非本地申请人须经学院向香港入境事务处申请学生签证/进入许可；内地学生只能以学生签证/学生许可申请来港修读全日制课程。",
  conditional_notes: lines(GENERAL_GAR, ENGLISH_CONDITIONAL,
    "官网的中文资格表适用于以中文为授课语言的本科项目，示例列出中国戏曲、戏剧、电影电视，并未将 BMus/Chinese Music 列入；本轮不为中乐方向外推额外中文分数。",
    "Performance 的五组专修方向与 Composition 的作品集要求分别记录；申请材料页面的校级数字文件要求不替代专修级试音原文。"),
  conditional_notes_structured: {
    gar: {
      hk_dse: {
        english: 3,
        chinese: 3,
        mathematics: 2,
        citizenship_and_social_development: "Attained",
        additional_subject: 2,
      },
      gaokao_english: 100,
      ib_total: 24,
      note: "其他学历/考试按官网 General Admission Requirements 原表与国家/地区认可资格页核定。",
    },
    english_paths: {
      ielts_academic: 5.5,
      toefl_ibt_current: 3.5,
      toefl_ibt_before_2026_01_21: 59,
      gaokao_english: 100,
      validity: "IELTS/TOEFL 成绩须在提交申请时距考试日期不超过两年。",
      restrictions: ["IELTS One Skill Retake not accepted", "TOEFL MyBest score not accepted"],
    },
    chinese_language: {
      status_for_bmus: "Unknown",
      note: "当前本科要求页只对以中文为授课语言的项目列出中文资格表，未明确说明 BMus/Chinese Music 的适用关系。",
    },
  },
  estimated_living_cost: null,
  estimated_living_cost_currency: null,
  review_status: "Needs Review",
  notes: lines(
    "申请费 HK$350 来自当前申请流程页；该页说明本科最多选择两个项目但只提交一份申请。",
    "2027/28 截止日尚未公布，按 R7 填 null/is_current=false；上一周期 2026/27 School of Music 截止日 2025-12-10 仅作 review_notes 证据，不冒充当前周期。",
    "resume、essay、recommendation letter 未在本科材料清单中明确要求，依 R3 不填 No，保留 Unknown/null。",
  ),
});

const auditionFor = (program) => {
  const composition = program.key === "composition";
  return {
    program_offering_ref: offeringRef(program),
    admission_cycle: CYCLE,
    is_current: false,
    prescreening_required: "Yes",
    prescreening_deadline: null,
    audition_required: "Yes",
    audition_format: "Multiple Rounds",
    repertoire_summary: composition
      ? "Composition and Electronic Music：初试提交四部近期作品及乐谱；复试为创作面谈与作曲相关笔试。"
      : "Performance：初试录像按 Keyboard、Strings、Woodwind/Brass/Percussion、Vocal Studies、Chinese Music 五组专修分别核实；复试为现场演奏，可能包含视奏、笔试及面试。",
    repertoire_structured: composition ? COMPOSITION_REPERTOIRE : PERFORMANCE_REPERTOIRE,
    video_requirements: composition
      ? "官网一方面写明所有申请人须提交近期高质量视频，另一方面又单独写明 Composition applicants 提交作品集；作曲申请人是否同时需要视频，官网当前页面未明确，保留该冲突，不静默取舍。"
      : "近期高质量独奏视频；演奏者位置须清晰可见；同一作品须一镜到底、不得后期剪辑；通过线上申请系统上传视频文件或视频链接。",
    file_format_requirements: null,
    accompaniment_requirements: composition
      ? null
      : "Strings、Voice及Woodwind/Brass/Percussion方向如演奏带钢琴伴奏作品，须自备钢琴伴奏者；Chinese Music复试明确为现场无伴奏演奏。",
    interview_or_callback_requirements: composition
      ? "通过初试后参加创作过程与作曲技艺面谈，并完成官网列明的配器、编曲、作曲、和声/对位及创作分析问答考试。"
      : "初试入选者参加学院现场复试；复试可能包含现场演奏、音乐理论与听觉测试、视奏及面试。官网要求面试讨论申请人学习演奏/作曲的投入及选择学院的原因。",
    special_notes:
      "官网说明部分主修名额有限且可能逐年变化；BMus 申请人若水平低于本科入学要求，学院可能将其转介至 Diploma in Music Foundations。非本地申请人如无法到学院参加笔试/最终试音，申请可能不再获进一步考虑。",
    conditional_notes: composition
      ? "Composition 的作品集与 Performance 的独奏录像不能互相替代；作曲方向未按 Performance 五组方向建立键。"
      : "只建立官网当前明确出现的五组 Performance 专修键；未按单件乐器拆分，也未将其他方向要求外推至中乐。",
    conditional_notes_structured: null,
    review_status: "Needs Review",
    notes: lines(
      "本条按 HKAPA School of Music 当前本科招生页及相应方向原文逐项整理；不从另一专修方向复制曲目条件。",
      composition
        ? "官网当前页面对 Composition 同时出现 all applicants video 与 composition applicants portfolio 两种表述，作为 CONFLICT 留待人工复核。"
        : "Performance 的五个键分别对应官网的 Piano、Violin/Viola/Cello/Double Bass/Harp/Classical Guitar、Woodwind/Brass/Percussion、Voice、Chinese Music 五个要求段落。",
    ),
  };
};

const source = (programOfferingRef, url, sourceTitle, sourceType, relatedField, quote, confidence = "High") => ({
  school_ref: SCHOOL,
  program_offering_ref: programOfferingRef,
  admission_cycle: CYCLE,
  source_url: url,
  source_title: sourceTitle,
  source_type: sourceType,
  retrieved_date: CHECKED,
  raw_markdown: null,
  source_quote: quote,
  related_field: relatedField,
  confidence_level: confidence,
  review_status: "Needs Review",
});

const programSources = programs.flatMap((program) => {
  const ref = offeringRef(program);
  return [
    source(ref, URL_PROGRAM, program.official_program_name, "Official Program Page",
      "program_offerings",
      `${program.official_program_name} is listed under the School of Music Bachelor of Music (Honours) Degree page. The page separates the two majors and lists Performance's five specialisation groups.`),
    source(ref, URL_PROGRAM_ZH, "音樂（榮譽）學士", "Official Program Page",
      "program_offerings",
      "中文页面列出作曲及电子音乐、演奏及五组专修，并将指挥及文化领袖说明为三、四年级经学院批准的双专修。"),
    source(ref, URL_MUSIC_ADMISSION, "Undergraduate and Post-Secondary", "Audition Requirements Page",
      "audition_requirements",
      program.key === "composition"
        ? "Composition applicants must submit a portfolio of four compositions for BMus (Hons), with scores; final interview and composition examination are specified."
        : "Performance requirements are grouped into Piano, Strings, Voice, Chinese Music and Woodwind/Brass/Percussion sections; BMus requirements were transcribed per section."),
  ];
});

const pkg = {
  schema_version: "stage_music_admissions_v3",
  status: "draft",
  last_checked: CHECKED,
  schools: [
    {
      school_ref: SCHOOL,
      school_name: "The Hong Kong Academy for Performing Arts",
      school_name_zh: "香港演艺学院",
      city: "Hong Kong",
      country: "China",
      region: "Hong Kong SAR",
      state_province: null,
      country_code: "HK",
      languages_of_instruction: ["English", "Chinese"],
      school_type: "Conservatory",
      official_website: `${BASE}/`,
      logo: null,
      card_image: null,
      intro_zh: "香港演艺学院是一所以实践为核心的专业表演艺术院校；本条目仅收录音乐学院 Bachelor of Music (Honours) 的作曲及电子音乐、演奏两条本科 offering。",
      ranking_source: null,
      ranking_position: null,
      notes: lines(
        "范围仅限 School of Music 的 Bachelor of Music (Honours)；Master of Music、Diploma in Music Foundations、Junior Music Programme 及其他学院所有项目排除。",
        "戏剧学院 Bachelor of Fine Arts (Honours) in Drama 的 Acting for Musical Theatre 不属于音乐学院，本轮不收，留待后续专项。",
        "港澳先例：country=China、region=Hong Kong SAR、country_code=HK；school_type=Conservatory 按术科招生与专业艺术院校实质判断。",
        "学费按非本地生主口径：HKD、per_year；本地生金额保留在 offering notes；publishing.cost_estimate_rmb 按运营者裁决填 null。",
      ),
    },
  ],
  fields: fields.map(([field_ref, field_name, field_name_zh, field_category]) => ({
    field_ref,
    field_name,
    field_name_zh,
    field_category,
    parent_field: null,
    field_group: null,
    aliases: null,
    description: null,
    display_order: null,
  })),
  degree_levels: degreeLevels.map(([degree_level_ref, degree_level_name, degree_level_name_zh, abbreviation]) => ({
    degree_level_ref,
    degree_level_name,
    degree_level_name_zh,
    abbreviation,
    degree_category: "Undergraduate",
    display_order: null,
    description: null,
  })),
  program_offerings: programs.map((program) => ({
    program_offering_ref: offeringRef(program),
    school_ref: SCHOOL,
    field_ref: program.field_ref,
    degree_level_ref: "bm",
    track_or_concentration: program.track_or_concentration,
    official_program_name: program.official_program_name,
    program_name_zh: program.program_name_zh,
    department: "School of Music",
    duration_years: 4,
    language_of_instruction: program.language_of_instruction,
    program_url: URL_PROGRAM,
    application_url: URL_APPLY,
    audition_url: URL_MUSIC_ADMISSION,
    international_url: `${BASE}/admissions/non-local-students`,
    card_summary_zh: null,
    degree_system: program.degree_system,
    tuition_currency: "HKD",
    tuition_amount_min: 63000,
    tuition_amount_max: 63000,
    tuition_period: "per_year",
    funding_policy: null,
    major_declaration_requirements: program.major_declaration_requirements,
    review_status: "Needs Review",
    last_checked: CHECKED,
    notes: lines(
      "官网 2026/27 Undergraduate Programmes 学费表：非本地生 HK$63,000/年；本地生 HK$47,000/年。本 offering 主字段按运营者裁决采用非本地生口径，本地生口径仅保留在此 notes。",
      "官网学费按学年、分两个等额 instalments 缴付；publishing.cost_estimate_rmb 依裁决留 null，不做汇率换算。",
      program.key === "performance"
        ? "官网 Performance 内方向只在 audition 的 repertoire_structured 中按五组键记录；不将乐器方向拆成独立 offering。"
        : "Composition and Electronic Music 按核心手艺归 composition / Composition/Theory；电子音乐不另造 field_ref。",
      "当前 BMus 英文/中文项目页未明确写出各方向授课语言；官方旧版 2025/26 prospectus 的语言说明仅作为低置信度 review 证据，未据此写入方向级硬要求。",
    ),
  })),
  application_requirements: programs.map(applicationFor),
  audition_requirements: programs.map(auditionFor),
  source_records: [
    source(null, URL_PROGRAM_INDEX, "Programme | School of Music", "Official Program Page", "program_offerings",
      "The School of Music programme index links Master of Music, Bachelor of Music (Honours) Degree, Diploma in Music Foundations and Junior Music Programme; only the Bachelor is in scope."),
    ...programSources,
    source(null, URL_ADMISSION, "Admission Requirements - Undergraduate Programmes", "Application Requirements Page", "application_requirements",
      "The current undergraduate page gives GAR and language admissions tables, including HKDSE, recognised qualifications, IELTS Academic, TOEFL iBT and Gaokao English routes."),
    source(null, URL_APPLY, "Application Procedures for Postgraduate, Undergraduate and Post-Secondary Programmes", "Application Requirements Page", "application_requirements",
      "Undergraduate applicants submit one application with up to two programme choices, pay a non-refundable HK$350 application fee, and upload identification, academic/qualification documents, digital files and applicable public-exam records."),
    source(null, URL_IMPORTANT_DATES, "Important Dates", "Deadline/Fee Page", "application_deadline",
      "For 2027/28 Admissions, undergraduate applications start 7 September 2026; interviews/auditions/admissions tests are December 2026 to May 2027. No undergraduate deadline is published on this page."),
    source(null, URL_DEADLINES, "Application Deadlines for Undergraduate and Post-Secondary Programmes", "Deadline/Fee Page", "application_deadline",
      "The current page lists School of Music Bachelor of Music (Honours) and Diploma in Music Foundations with 10 December 2025 (closed); it does not list a 2027/28 deadline."),
    source(null, URL_FEES, "Fees", "Deadline/Fee Page", "tuition",
      "For Academic Year 2026/27, Undergraduate Programmes tuition is HK$47,000 for local students and HK$63,000 for non-local students; fees are payable in two equal instalments."),
    source(null, URL_FEES, "Fees", "International Students Page", "international_applicant_notes",
      "The live Fees page currently states a non-refundable HK$500 student visa handling fee for non-local students."),
    source(null, URL_FEES_DRAFT_SNAPSHOT, "Fees (draft snapshot)", "International Students Page", "international_applicant_notes",
      "A same-site draft snapshot retrieved during extraction displayed HK$400 for the non-local student visa handling fee; this conflicts with the live page and is retained in review_notes.", "Low"),
    source(null, URL_NONLOCAL, "Definition of Local and Non-local Students", "International Students Page", "international_applicant_notes",
      "Student visa/entry permit holders are classified as non-local students; local and non-local tuition levels differ for some programmes."),
    source(null, URL_VISA, "Visa Application", "International Students Page", "international_applicant_notes",
      "Non-local applicants need a student visa/entry permit; Mainland students may apply for entry to pursue full-time programmes at the Academy."),
    source(null, URL_OFFICIAL_PROSPECTUS, "Undergraduate and Post-secondary Programmes Prospectus 2025/26", "Official Program Page", "language_of_instruction",
      "The latest located official prospectus states Chinese for Chinese Music instrument specialisations under Performance and English for the rest; current 2027/28 BMus pages do not restate this, so it is retained only as low-confidence review evidence.", "Low"),
    source(null, URL_DRAMA, "Study With Us | School of Drama", "Official Program Page", "scope",
      "Acting for Musical Theatre is a major under the School of Drama Bachelor of Fine Arts (Honours) in Drama and is excluded from the School of Music package."),
  ],
  publishing: {
    programs: programs.map((program) => ({
      program_offering_ref: offeringRef(program),
      slug: slugOf(program),
      answer_sentence_zh: null,
      field_tiers: {},
      cost_estimate_rmb: null,
      badges: [],
      freshness_flag: {
        status: "unknown",
        last_verified: CHECKED,
        days_since_update: 0,
      },
    })),
  },
  data_quality: {
    overall_confidence: "Medium",
    missing_critical_fields: [
      "2027/28 application_deadline：官网尚未公布，按 R7 填 null/is_current=false",
      "program_offerings.language_of_instruction：当前 2027/28 BMus 页面未按方向明确写出授课语言",
      "performance portfolio_required：官网明确要求视频，但未用否定句排除作品集，依 R3 保留 Unknown",
      "prescreening_deadline：官网未公布独立于申请截止日的预试音上传截止日",
      "publishing.cost_estimate_rmb：运营者裁决留 null",
    ],
    needs_human_review: true,
    review_notes: [
      "⚠ 未经人工复核。抽取方不给自己盖 Verified；workflow_status.review_status 保持 unreviewed。",
      "【范围】仅 2 条 School of Music Bachelor of Music (Honours) offering：Composition and Electronic Music、Performance；研究生、文凭、青少年及其他学院排除。",
      "【归类先例】Composition and Electronic Music 使用现有 field_ref composition / Composition/Theory；判断依据是核心手艺为 composition，电子音乐为修饰/组成部分，不另造 field_ref。",
      "【C4 语义】Conducting and Cultural Leadership 仅作为入学后可选、经学院批准的第二专修写入 major_declaration_requirements；措辞以“入学后可选”开头，不表达必经门槛。该门槛型/加修型语义差列入风格指南待议项。",
      "【R1/C5】Performance 只建立 Keyboard、Strings、Woodwind_Brass_and_Percussion、Vocal_Studies、Chinese_Music 五个方向键；每键均来自官网对应段落，未将单件乐器拆 offering，未跨方向外推。",
      "【Composition audition 冲突】同一官网本科招生页写“All applicants”须提交近期视频，同时又写 Composition applicants 须提交作品集；作曲申请人是否两者均需，原文未明确，保留 CONFLICT。",
      "【三态】推荐信、简历、Essay 未在本科材料清单中明确要求，未写 No；Performance 的作品集字段因官网明确视频但未明确否定作品集，保留 Unknown。",
      "【日期】2027/28 已公布申请开始日 2026-09-07、面试/试音/入学测试窗口 2026-12 至 2027-05，但截至核实日未公布 School of Music 截止日；2026/27 的 2025-12-10 已关闭，不冒充当前周期。",
      "【学费】非本地生主字段为 HK$63,000/年，本地生 HK$47,000/年写入 notes；币种 HKD、周期 per_year；cost_estimate_rmb 依裁决为 null。",
      "【官网费用冲突】实时 Fees 页面显示非本地学生签证手续费 HK$500；同站带 draft=true 的旧快照显示 HK$400。按当前实时页面取 HK$500，并保留旧快照与冲突说明。",
      "【语言】当前本科要求页列出 IELTS 5.5、TOEFL 新制 3.5/旧制 59、Gaokao 英语 100 等替代路径；TOEFL 新旧值按先例并存。中文资格表的官网示例未包含 BMus/Chinese Music，因此未外推中乐方向本科中文分数门槛。",
      "【授课语言】最新定位到的官方 2025/26 prospectus 写明中乐专修中文、其余英语；当前 2027/28 BMus 中英文项目页未重复该表述，故未写入方向级硬字段，仅以低置信度 source_record 留痕。",
      "【底稿更新提示】底稿记录的是上一轮周期且提到下一周期尚未查到；官网当前已出现 2027/28 开始日与遴选窗口。底稿中的学费/签证手续费等具体数字不直接采用；本包使用官网当前核实值，并单独保留费用页冲突。",
    ],
  },
  workflow_status: {
    extraction_status: "complete",
    review_status: "unreviewed",
    ready_for_directus_import: false,
  },
};

writeFileSync(OUT, JSON.stringify(pkg, null, 2), "utf8");
console.log(
  `已生成 ${OUT}\n` +
  `  学校: ${pkg.schools[0].school_name} (${SCHOOL})\n` +
  `  专业: ${pkg.program_offerings.length} 条本科 offering\n` +
  `  申请要求: ${pkg.application_requirements.length} 条 · 试音要求: ${pkg.audition_requirements.length} 条\n` +
  `  来源记录: ${pkg.source_records.length} 条 · 复核备注: ${pkg.data_quality.review_notes.length} 条`,
);
