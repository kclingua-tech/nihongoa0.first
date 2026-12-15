export type LessonStageId =
  | 'grammar-desu'
  | 'jobs-wordbank'
  | 'jobs-flashcards'
  | 'jobs-matching'
  | 'jobs-speaking'
  | 'countries-wordbank'
  | 'countries-flashcards'
  | 'countries-matching'
  | 'countries-speaking'
  | 'grammar-janai'
  | 'janai-practice'
  | 'final-dialogue'
  | 'congratulations';

export type ChapterId = 'intro' | 'jobs' | 'countries' | 'negative' | 'dialogue';

export interface LessonStageMeta {
  id: LessonStageId;
  chapter: ChapterId;
  title: string;
  shortTitle: string;
  subtitle: string;
}

export const CHAPTERS: { id: ChapterId; label: string; firstStage: LessonStageId }[] = [
  { id: 'intro', label: 'Введение', firstStage: 'grammar-desu' },
  { id: 'jobs', label: 'Профессии', firstStage: 'jobs-wordbank' },
  { id: 'countries', label: 'Страны', firstStage: 'countries-wordbank' },
  { id: 'negative', label: 'Отрицание', firstStage: 'grammar-janai' },
  { id: 'dialogue', label: 'Диалог', firstStage: 'final-dialogue' },
];

export const LESSON_STAGES: LessonStageMeta[] = [
  {
    id: 'grammar-desu',
    chapter: 'intro',
    title: 'Грамматика: A は B です',
    shortTitle: 'Правило です',
    subtitle: 'Учимся представляться и говорить о себе по-японски',
  },
  {
    id: 'jobs-wordbank',
    chapter: 'jobs',
    title: 'Словарь: Профессии',
    shortTitle: 'Словарь',
    subtitle: 'Двенадцать полезных слов о профессиях и занятиях',
  },
  {
    id: 'jobs-flashcards',
    chapter: 'jobs',
    title: 'Карточки: Произношение',
    shortTitle: 'Карточки',
    subtitle: 'Слушайте, переворачивайте и тренируйте произношение',
  },
  {
    id: 'jobs-matching',
    chapter: 'jobs',
    title: 'Игра на соответствие',
    shortTitle: 'Соответствие',
    subtitle: 'Соедините японские слова с их переводом на русский',
  },
  {
    id: 'jobs-speaking',
    chapter: 'jobs',
    title: 'Устная и письменная практика: Имена и профессии',
    shortTitle: 'Речь',
    subtitle: 'Представьте человека по картинке без подсказок',
  },
  {
    id: 'countries-wordbank',
    chapter: 'countries',
    title: 'Словарь: Страны и национальности',
    shortTitle: 'Словарь',
    subtitle: 'Учимся говорить, из какой мы страны',
  },
  {
    id: 'countries-flashcards',
    chapter: 'countries',
    title: 'Карточки: Страны',
    shortTitle: 'Карточки',
    subtitle: 'Запоминаем звучание названий стран по-японски',
  },
  {
    id: 'countries-matching',
    chapter: 'countries',
    title: 'Игра на соответствие: Страны',
    shortTitle: 'Соответствие',
    subtitle: 'Проверьте память — найдите все пары',
  },
  {
    id: 'countries-speaking',
    chapter: 'countries',
    title: 'Устная и письменная практика: Страны',
    shortTitle: 'Речь',
    subtitle: 'Назовите героя по картинке и расскажите, откуда он',
  },
  {
    id: 'grammar-janai',
    chapter: 'negative',
    title: 'Грамматика: じゃないです',
    shortTitle: 'Правило じゃないです',
    subtitle: 'Учимся вежливо говорить «не является»',
  },
  {
    id: 'janai-practice',
    chapter: 'negative',
    title: 'Практика: Кто это на картинке?',
    shortTitle: 'Правда или нет',
    subtitle: 'Подтвердите или опровергните имя и профессию героя',
  },
  {
    id: 'final-dialogue',
    chapter: 'dialogue',
    title: 'Финальный диалог: Знакомство',
    shortTitle: 'Диалог',
    subtitle: 'Заполните пропуски и представьтесь сами по-японски',
  },
  {
    id: 'congratulations',
    chapter: 'dialogue',
    title: 'Поздравление: Урок 1 завершён',
    shortTitle: 'Финал',
    subtitle: 'Отличная работа! Подводим итоги первого урока',
  },
];

export interface VocabItem {
  id: string;
  kana: string;
  kanji: string;
  romaji: string;
  ru: string;
  category: 'job' | 'country';
  nationalityKana?: string;
  nationalityKanji?: string;
  nationalityRomaji?: string;
  nationalityRu?: string;
  exampleKana: string;
  exampleRomaji: string;
  exampleRu: string;
  hint: string;
}

export const JOB_VOCAB: VocabItem[] = [
  {
    id: 'kaishain',
    kana: 'かいしゃいん',
    kanji: '会社員',
    romaji: 'kaishain',
    ru: 'офисный работник',
    category: 'job',
    exampleKana: 'たけださんは かいしゃいんです。',
    exampleRomaji: 'Takeda-san wa kaishain desu.',
    exampleRu: 'Такеда — офисный работник.',
    hint: 'Сотрудник компании; одно из самых частых слов при знакомстве в Японии.',
  },
  {
    id: 'sensei',
    kana: 'せんせい',
    kanji: '先生',
    romaji: 'sensei',
    ru: 'учитель',
    category: 'job',
    exampleKana: 'マリアさんは せんせいです。',
    exampleRomaji: 'Maria-san wa sensei desu.',
    exampleRu: 'Мария — учитель.',
    hint: 'Используется также как уважительное обращение к преподавателю или врачу.',
  },
  {
    id: 'gakusei',
    kana: 'がくせい',
    kanji: '学生',
    romaji: 'gakusei',
    ru: 'студент',
    category: 'job',
    exampleKana: 'レオさんは がくせいです。',
    exampleRomaji: 'Reo-san wa gakusei desu.',
    exampleRu: 'Лео — студент.',
    hint: 'Означает учащегося школы, колледжа или университета.',
  },
  {
    id: 'isha',
    kana: 'いしゃ',
    kanji: '医者',
    romaji: 'isha',
    ru: 'врач',
    category: 'job',
    exampleKana: 'キムさんは いしゃです。',
    exampleRomaji: 'Kimu-san wa isha desu.',
    exampleRu: 'Ким — врач.',
    hint: 'Состоит из двух иероглифов: «медицина» и «человек».',
  },
  {
    id: 'shufu',
    kana: 'しゅふ',
    kanji: '主婦',
    romaji: 'shufu',
    ru: 'домохозяйка',
    category: 'job',
    exampleKana: 'ジュリさんは しゅふです。',
    exampleRomaji: 'Juri-san wa shufu desu.',
    exampleRu: 'Джули — домохозяйка.',
    hint: 'Часто встречается в анкетах и при знакомстве в Японии.',
  },
  {
    id: 'enjinia',
    kana: 'エンジニア',
    kanji: 'エンジニア',
    romaji: 'enjinia',
    ru: 'инженер',
    category: 'job',
    exampleKana: 'ケンさんは エンジニアです。',
    exampleRomaji: 'Ken-san wa enjinia desu.',
    exampleRu: 'Кэн — инженер.',
    hint: 'Заимствованное слово, поэтому записывается слоговой азбукой катакана.',
  },
  {
    id: 'koumuin',
    kana: 'こうむいん',
    kanji: '公務員',
    romaji: 'koumuin',
    ru: 'госслужащий',
    category: 'job',
    exampleKana: 'さとうさんは こうむいんです。',
    exampleRomaji: 'Satou-san wa koumuin desu.',
    exampleRu: 'Сато — госслужащий.',
    hint: 'Сочетание «ou» произносится как долгое «о» (ko-o-mu-in).',
  },
  {
    id: 'haiyuu',
    kana: 'はいゆう',
    kanji: '俳優',
    romaji: 'haiyuu',
    ru: 'актёр / актриса',
    category: 'job',
    exampleKana: 'エミリーさんは はいゆうです。',
    exampleRomaji: 'Emirii-san wa haiyuu desu.',
    exampleRu: 'Эмили — актриса.',
    hint: 'Обратите внимание на долгое «у» в конце слова (hai-yuu).',
  },
  {
    id: 'gaka',
    kana: 'がか',
    kanji: '画家',
    romaji: 'gaka',
    ru: 'художник',
    category: 'job',
    exampleKana: 'ハルさんは がかです。',
    exampleRomaji: 'Haru-san wa gaka desu.',
    exampleRu: 'Хару — художник.',
    hint: 'Короткое слово: «га» (картина) + «ка» (мастер).',
  },
  {
    id: 'keisatsukan',
    kana: 'けいさつかん',
    kanji: '警察官',
    romaji: 'keisatsukan',
    ru: 'полицейский',
    category: 'job',
    exampleKana: 'だいちさんは けいさつかんです。',
    exampleRomaji: 'Daichi-san wa keisatsukan desu.',
    exampleRu: 'Даити — полицейский.',
    hint: 'Слово состоит из «кэйсацу» (полиция) + «кан» (должностное лицо).',
  },
  {
    id: 'kisha',
    kana: 'きしゃ',
    kanji: '記者',
    romaji: 'kisha',
    ru: 'журналист',
    category: 'job',
    exampleKana: 'ゆみさんは きしゃです。',
    exampleRomaji: 'Yumi-san wa kisha desu.',
    exampleRu: 'Юми — журналист.',
    hint: 'Не путайте с «isha» (врач) — здесь в начале звук «k».',
  },
  {
    id: 'puroguramaa',
    kana: 'プログラマー',
    kanji: 'プログラマー',
    romaji: 'puroguramaa',
    ru: 'программист',
    category: 'job',
    exampleKana: 'レンさんは プログラマーです。',
    exampleRomaji: 'Ren-san wa puroguramaa desu.',
    exampleRu: 'Рэн — программист.',
    hint: 'Знак «ー» в катакане удлиняет последний гласный «а».',
  },
];

export const COUNTRY_VOCAB: VocabItem[] = [
  {
    id: 'nihon',
    kana: 'にほん',
    kanji: '日本',
    romaji: 'nihon',
    ru: 'Япония',
    category: 'country',
    nationalityKana: 'にほんじん',
    nationalityKanji: '日本人',
    nationalityRomaji: 'nihonjin',
    nationalityRu: 'японец / японка',
    exampleKana: 'たけださんは にほんじんです。',
    exampleRomaji: 'Takeda-san wa nihonjin desu.',
    exampleRu: 'Такеда — японец (из Японии).',
    hint: 'Добавьте 〜じん (jin) к названию страны, чтобы получить национальность.',
  },
  {
    id: 'roshia',
    kana: 'ロシア',
    kanji: 'ロシア',
    romaji: 'roshia',
    ru: 'Россия',
    category: 'country',
    nationalityKana: 'ロシアじん',
    nationalityKanji: 'ロシア人',
    nationalityRomaji: 'roshiajin',
    nationalityRu: 'россиянин / россиянка',
    exampleKana: 'サナさんは ロシアじんです。',
    exampleRomaji: 'Sana-san wa roshiajin desu.',
    exampleRu: 'Сана — россиянка (из России).',
    hint: 'Записывается катаканой: ロ (ro) シ (shi) ア (a).',
  },
  {
    id: 'amerika',
    kana: 'アメリカ',
    kanji: 'アメリカ',
    romaji: 'amerika',
    ru: 'США',
    category: 'country',
    nationalityKana: 'アメリカじん',
    nationalityKanji: 'アメリカ人',
    nationalityRomaji: 'amerikajin',
    nationalityRu: 'американец / американка',
    exampleKana: 'ジュリさんは アメリカじんです。',
    exampleRomaji: 'Juri-san wa amerikajin desu.',
    exampleRu: 'Джули — американка.',
    hint: 'США в японском языке коротко называют «Amerika».',
  },
  {
    id: 'kankoku',
    kana: 'かんこく',
    kanji: '韓国',
    romaji: 'kankoku',
    ru: 'Южная Корея',
    category: 'country',
    nationalityKana: 'かんこくじん',
    nationalityKanji: '韓国人',
    nationalityRomaji: 'kankokujin',
    nationalityRu: 'кореец / кореянка',
    exampleKana: 'キムさんは かんこくじんです。',
    exampleRomaji: 'Kimu-san wa kankokujin desu.',
    exampleRu: 'Ким — кореец.',
    hint: 'Записывается хираганой или иероглифами 韓国.',
  },
  {
    id: 'igirisu',
    kana: 'イギリス',
    kanji: 'イギリス',
    romaji: 'igirisu',
    ru: 'Великобритания',
    category: 'country',
    nationalityKana: 'イギリスじん',
    nationalityKanji: 'イギリス人',
    nationalityRomaji: 'igirisujin',
    nationalityRu: 'британец / британка',
    exampleKana: 'エミリーさんは イギリスじんです。',
    exampleRomaji: 'Emirii-san wa igirisujin desu.',
    exampleRu: 'Эмили — британка.',
    hint: 'Последний гласный «u» в «su» произносится очень кратко.',
  },
  {
    id: 'furansu',
    kana: 'フランス',
    kanji: 'フランス',
    romaji: 'furansu',
    ru: 'Франция',
    category: 'country',
    nationalityKana: 'フランスじん',
    nationalityKanji: 'フランス人',
    nationalityRomaji: 'furansujin',
    nationalityRu: 'француз / француженка',
    exampleKana: 'レオさんは フランスじんです。',
    exampleRomaji: 'Reo-san wa furansujin desu.',
    exampleRu: 'Лео — француз.',
    hint: 'Японцы передают звук «f» сочетанием フ (fu).',
  },
  {
    id: 'chuugoku',
    kana: 'ちゅうごく',
    kanji: '中国',
    romaji: 'chuugoku',
    ru: 'Китай',
    category: 'country',
    nationalityKana: 'ちゅうごくじん',
    nationalityKanji: '中国人',
    nationalityRomaji: 'chuugokujin',
    nationalityRu: 'китаец / китаянка',
    exampleKana: 'ワンさんは ちゅうごくじんです。',
    exampleRomaji: 'Wan-san wa chuugokujin desu.',
    exampleRu: 'Ван — китаец.',
    hint: 'Долгий гласный «chuu» тянется чуть дольше обычного слога.',
  },
  {
    id: 'doitsu',
    kana: 'ドイツ',
    kanji: 'ドイツ',
    romaji: 'doitsu',
    ru: 'Германия',
    category: 'country',
    nationalityKana: 'ドイツじん',
    nationalityKanji: 'ドイツ人',
    nationalityRomaji: 'doitsujin',
    nationalityRu: 'немец / немка',
    exampleKana: 'ハンスさんは ドイツじんです。',
    exampleRomaji: 'Hansu-san wa doitsujin desu.',
    exampleRu: 'Ганс — немец.',
    hint: 'Слово происходит от немецкого «Deutschland».',
  },
  {
    id: 'ejiputo',
    kana: 'エジプト',
    kanji: 'エジプト',
    romaji: 'ejiputo',
    ru: 'Египет',
    category: 'country',
    nationalityKana: 'エジプトじん',
    nationalityKanji: 'エジプト人',
    nationalityRomaji: 'ejiputojin',
    nationalityRu: 'египтянин / египтянка',
    exampleKana: 'オマルさんは エジプトじんです。',
    exampleRomaji: 'Omaru-san wa ejiputojin desu.',
    exampleRu: 'Омар — египтянин.',
    hint: 'Записывается катаканой: エ (e) ジ (ji) プ (pu) ト (to).',
  },
];

export type PortraitId =
  | 'takeda'
  | 'maria'
  | 'leo'
  | 'kim'
  | 'julie'
  | 'ken'
  | 'sato'
  | 'emily'
  | 'haru'
  | 'daichi'
  | 'yumi'
  | 'ren';

export interface CharacterProfile {
  id: PortraitId;
  nameKana: string;
  nameRomaji: string;
  nameRu: string;
  jobId: string;
  countryId: string;
}

export const CHARACTERS: Record<PortraitId, CharacterProfile> = {
  takeda: { id: 'takeda', nameKana: 'たけだ', nameRomaji: 'Takeda', nameRu: 'Такеда', jobId: 'kaishain', countryId: 'nihon' },
  maria: { id: 'maria', nameKana: 'マリア', nameRomaji: 'Maria', nameRu: 'Мария', jobId: 'sensei', countryId: 'roshia' },
  leo: { id: 'leo', nameKana: 'レオ', nameRomaji: 'Reo', nameRu: 'Лео', jobId: 'gakusei', countryId: 'furansu' },
  kim: { id: 'kim', nameKana: 'キム', nameRomaji: 'Kimu', nameRu: 'Ким', jobId: 'isha', countryId: 'kankoku' },
  julie: { id: 'julie', nameKana: 'ジュリ', nameRomaji: 'Juri', nameRu: 'Джули', jobId: 'shufu', countryId: 'amerika' },
  ken: { id: 'ken', nameKana: 'ケン', nameRomaji: 'Ken', nameRu: 'Кэн', jobId: 'enjinia', countryId: 'nihon' },
  sato: { id: 'sato', nameKana: 'さとう', nameRomaji: 'Satou', nameRu: 'Сато', jobId: 'koumuin', countryId: 'chuugoku' },
  emily: { id: 'emily', nameKana: 'エミリー', nameRomaji: 'Emirii', nameRu: 'Эмили', jobId: 'haiyuu', countryId: 'igirisu' },
  haru: { id: 'haru', nameKana: 'ハル', nameRomaji: 'Haru', nameRu: 'Хару', jobId: 'gaka', countryId: 'doitsu' },
  daichi: { id: 'daichi', nameKana: 'だいち', nameRomaji: 'Daichi', nameRu: 'Даити', jobId: 'keisatsukan', countryId: 'ejiputo' },
  yumi: { id: 'yumi', nameKana: 'ゆみ', nameRomaji: 'Yumi', nameRu: 'Юми', jobId: 'kisha', countryId: 'nihon' },
  ren: { id: 'ren', nameKana: 'レン', nameRomaji: 'Ren', nameRu: 'Рэн', jobId: 'puroguramaa', countryId: 'amerika' },
};

export interface SpeakingPrompt {
  id: string;
  characterId: PortraitId;
  countryId?: string;
  promptRu: string;
  targetKana: string;
  targetKanji: string;
  targetRomaji: string;
  translationRu: string;
  acceptedKeywords: string[];
}

export const JOB_SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: 'spk-takeda-job',
    characterId: 'takeda',
    promptRu: 'Назовите по картинке, кто это и кем работает (офисный работник).',
    targetKana: 'これは たけださんです。たけださんは かいしゃいんです。',
    targetKanji: 'これはたけださんです。たけださんは会社員です。',
    targetRomaji: 'Kore wa Takeda-san desu. Takeda-san wa kaishain desu.',
    translationRu: 'Это Такеда. Такеда — офисный работник.',
    acceptedKeywords: ['たけだ', 'かいしゃいん', '会社員', 'takeda', 'kaishain'],
  },
  {
    id: 'spk-maria-job',
    characterId: 'maria',
    promptRu: 'Назовите по картинке, кто это и кем работает (учитель).',
    targetKana: 'これは マリアさんです。マリアさんは せんせいです。',
    targetKanji: 'これはマリアさんです。マリアさんは先生です。',
    targetRomaji: 'Kore wa Maria-san desu. Maria-san wa sensei desu.',
    translationRu: 'Это Мария. Мария — учитель.',
    acceptedKeywords: ['マリア', 'まりあ', 'せんせい', '先生', 'maria', 'sensei'],
  },
  {
    id: 'spk-leo-job',
    characterId: 'leo',
    promptRu: 'Назовите по картинке, кто это и кто он по статусу (студент).',
    targetKana: 'これは レオさんです。レオさんは がくせいです。',
    targetKanji: 'これはレオさんです。レオさんは学生です。',
    targetRomaji: 'Kore wa Reo-san desu. Reo-san wa gakusei desu.',
    translationRu: 'Это Лео. Лео — студент.',
    acceptedKeywords: ['レオ', 'れお', 'がくせい', '学生', 'reo', 'leo', 'gakusei'],
  },
  {
    id: 'spk-kim-job',
    characterId: 'kim',
    promptRu: 'Назовите по картинке, кто это и кем работает (врач).',
    targetKana: 'これは キムさんです。キムさんは いしゃです。',
    targetKanji: 'これはキムさんです。キムさんは医者です。',
    targetRomaji: 'Kore wa Kimu-san desu. Kimu-san wa isha desu.',
    translationRu: 'Это Ким. Ким — врач.',
    acceptedKeywords: ['キム', 'きむ', 'いしゃ', '医者', 'kimu', 'kim', 'isha'],
  },
  {
    id: 'spk-julie-job',
    characterId: 'julie',
    promptRu: 'Назовите по картинке, кто это и чем занимается (домохозяйка).',
    targetKana: 'これは ジュリさんです。ジュリさんは しゅふです。',
    targetKanji: 'これはジュリさんです。ジュリさんは主婦です。',
    targetRomaji: 'Kore wa Juri-san desu. Juri-san wa shufu desu.',
    translationRu: 'Это Джули. Джули — домохозяйка.',
    acceptedKeywords: ['ジュリ', 'じゅり', 'しゅふ', '主婦', 'juri', 'shufu'],
  },
  {
    id: 'spk-ken-job',
    characterId: 'ken',
    promptRu: 'Назовите по картинке, кто это и кем работает (инженер).',
    targetKana: 'これは ケンさんです。ケンさんは エンジニアです。',
    targetKanji: 'これはケンさんです。ケンさんはエンジニアです。',
    targetRomaji: 'Kore wa Ken-san desu. Ken-san wa enjinia desu.',
    translationRu: 'Это Кэн. Кэн — инженер.',
    acceptedKeywords: ['ケン', 'けん', 'エンジニア', 'ken', 'enjinia'],
  },
  {
    id: 'spk-sato-job',
    characterId: 'sato',
    promptRu: 'Назовите по картинке, кто это и кем работает (госслужащий).',
    targetKana: 'これは さとうさんです。さとうさんは こうむいんです。',
    targetKanji: 'これはさとうさんです。さとうさんは公務員です。',
    targetRomaji: 'Kore wa Satou-san desu. Satou-san wa koumuin desu.',
    translationRu: 'Это Сато. Сато — госслужащий.',
    acceptedKeywords: ['さとう', 'こうむいん', '公務員', 'satou', 'koumuin'],
  },
  {
    id: 'spk-emily-job',
    characterId: 'emily',
    promptRu: 'Назовите по картинке, кто это и кем работает (актриса).',
    targetKana: 'これは エミリーさんです。エミリーさんは はいゆうです。',
    targetKanji: 'これはエミリーさんです。エミリーさんは俳優です。',
    targetRomaji: 'Kore wa Emirii-san desu. Emirii-san wa haiyuu desu.',
    translationRu: 'Это Эмили. Эмили — актриса.',
    acceptedKeywords: ['エミリー', 'はいゆう', '俳優', 'emirii', 'haiyuu'],
  },
  {
    id: 'spk-haru-job',
    characterId: 'haru',
    promptRu: 'Назовите по картинке, кто это и кем работает (художник).',
    targetKana: 'これは ハルさんです。ハルさんは がかです。',
    targetKanji: 'これはハルさんです。ハルさんは画家です。',
    targetRomaji: 'Kore wa Haru-san desu. Haru-san wa gaka desu.',
    translationRu: 'Это Хару. Хару — художник.',
    acceptedKeywords: ['ハル', 'はる', 'がか', '画家', 'haru', 'gaka'],
  },
  {
    id: 'spk-daichi-job',
    characterId: 'daichi',
    promptRu: 'Назовите по картинке, кто это и кем работает (полицейский).',
    targetKana: 'これは だいちさんです。だいちさんは けいさつかんです。',
    targetKanji: 'これはだいちさんです。だいちさんは警察官です。',
    targetRomaji: 'Kore wa Daichi-san desu. Daichi-san wa keisatsukan desu.',
    translationRu: 'Это Даити. Даити — полицейский.',
    acceptedKeywords: ['だいち', 'けいさつかん', '警察官', 'daichi', 'keisatsukan'],
  },
  {
    id: 'spk-yumi-job',
    characterId: 'yumi',
    promptRu: 'Назовите по картинке, кто это и кем работает (журналист).',
    targetKana: 'これは ゆみさんです。ゆみさんは きしゃです。',
    targetKanji: 'これはゆみさんです。ゆみさんは記者です。',
    targetRomaji: 'Kore wa Yumi-san desu. Yumi-san wa kisha desu.',
    translationRu: 'Это Юми. Юми — журналист.',
    acceptedKeywords: ['ゆみ', 'きしゃ', '記者', 'yumi', 'kisha'],
  },
  {
    id: 'spk-ren-job',
    characterId: 'ren',
    promptRu: 'Назовите по картинке, кто это и кем работает (программист).',
    targetKana: 'これは レンさんです。レンさんは プログラマーです。',
    targetKanji: 'これはレンさんです。レンさんはプログラマーです。',
    targetRomaji: 'Kore wa Ren-san desu. Ren-san wa puroguramaa desu.',
    translationRu: 'Это Рэн. Рэн — программист.',
    acceptedKeywords: ['レン', 'れん', 'プログラマー', 'ren', 'puroguramaa'],
  },
];

export const COUNTRY_SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: 'spk-takeda-country',
    characterId: 'takeda',
    countryId: 'nihon',
    promptRu: 'Представьте Такеду и назовите его страну по флагу (Япония).',
    targetKana: 'これは たけださんです。たけださんは にほんじんです。',
    targetKanji: 'これはたけださんです。たけださんは日本人です。',
    targetRomaji: 'Kore wa Takeda-san desu. Takeda-san wa nihonjin desu.',
    translationRu: 'Это Такеда. Такеда — японец (из Японии).',
    acceptedKeywords: ['たけだ', 'にほん', '日本', 'takeda', 'nihon'],
  },
  {
    id: 'spk-maria-country',
    characterId: 'maria',
    countryId: 'roshia',
    promptRu: 'Представьте Марию и назовите её страну по флагу (Россия).',
    targetKana: 'これは マリアさんです。マリアさんは ロシアじんです。',
    targetKanji: 'これはマリアさんです。マリアさんはロシア人です。',
    targetRomaji: 'Kore wa Maria-san desu. Maria-san wa roshiajin desu.',
    translationRu: 'Это Мария. Мария — россиянка (из России).',
    acceptedKeywords: ['マリア', 'ロシア', 'ろしあ', 'maria', 'roshia'],
  },
  {
    id: 'spk-kim-country',
    characterId: 'kim',
    countryId: 'kankoku',
    promptRu: 'Представьте Кима и назовите его страну по флагу (Южная Корея).',
    targetKana: 'これは キムさんです。キムさんは かんこくじんです。',
    targetKanji: 'これはキムさんです。キムさんは韓国人です。',
    targetRomaji: 'Kore wa Kimu-san desu. Kimu-san wa kankokujin desu.',
    translationRu: 'Это Ким. Ким — кореец (из Южной Кореи).',
    acceptedKeywords: ['キム', 'かんこく', '韓国', 'kimu', 'kankoku'],
  },
  {
    id: 'spk-julie-country',
    characterId: 'julie',
    countryId: 'amerika',
    promptRu: 'Представьте Джули и назовите её страну по флагу (США).',
    targetKana: 'これは ジュリさんです。ジュリさんは アメリカじんです。',
    targetKanji: 'これはジュリさんです。ジュリさんはアメリカ人です。',
    targetRomaji: 'Kore wa Juri-san desu. Juri-san wa amerikajin desu.',
    translationRu: 'Это Джули. Джули — американка (из США).',
    acceptedKeywords: ['ジュリ', 'アメリカ', 'juri', 'amerika'],
  },
  {
    id: 'spk-emily-country',
    characterId: 'emily',
    countryId: 'igirisu',
    promptRu: 'Представьте Эмили и назовите её страну по флагу (Великобритания).',
    targetKana: 'これは エミリーさんです。エミリーさんは イギリスじんです。',
    targetKanji: 'これはエミリーさんです。エミリーさんはイギリス人です。',
    targetRomaji: 'Kore wa Emirii-san desu. Emirii-san wa igirisujin desu.',
    translationRu: 'Это Эмили. Эмили — британка (из Великобритании).',
    acceptedKeywords: ['エミリー', 'イギリス', 'emirii', 'igirisu'],
  },
  {
    id: 'spk-leo-country',
    characterId: 'leo',
    countryId: 'furansu',
    promptRu: 'Представьте Лео и назовите его страну по флагу (Франция).',
    targetKana: 'これは レオさんです。レオさんは フランスじんです。',
    targetKanji: 'これはレオさんです。レオさんはフランス人です。',
    targetRomaji: 'Kore wa Reo-san desu. Reo-san wa furansujin desu.',
    translationRu: 'Это Лео. Лео — француз (из Франции).',
    acceptedKeywords: ['レオ', 'フランス', 'reo', 'furansu'],
  },
  {
    id: 'spk-sato-country',
    characterId: 'sato',
    countryId: 'chuugoku',
    promptRu: 'Представьте Сато и назовите страну по флагу (Китай).',
    targetKana: 'これは さとうさんです。さとうさんは ちゅうごくじんです。',
    targetKanji: 'これはさとうさんです。さとうさんは中国人です。',
    targetRomaji: 'Kore wa Satou-san desu. Satou-san wa chuugokujin desu.',
    translationRu: 'Это Сато. Сато — из Китая.',
    acceptedKeywords: ['さとう', 'ちゅうごく', '中国', 'satou', 'chuugoku'],
  },
  {
    id: 'spk-haru-country',
    characterId: 'haru',
    countryId: 'doitsu',
    promptRu: 'Представьте Хару и назовите страну по флагу (Германия).',
    targetKana: 'これは ハルさんです。ハルさんは ドイツじんです。',
    targetKanji: 'これはハルさんです。ハルさんはドイツ人です。',
    targetRomaji: 'Kore wa Haru-san desu. Haru-san wa doitsujin desu.',
    translationRu: 'Это Хару. Хару — из Германии.',
    acceptedKeywords: ['ハル', 'ドイツ', 'haru', 'doitsu'],
  },
  {
    id: 'spk-daichi-country',
    characterId: 'daichi',
    countryId: 'ejiputo',
    promptRu: 'Представьте Даити и назовите страну по флагу (Египет).',
    targetKana: 'これは だいちさんです。だいちさんは エジプトじんです。',
    targetKanji: 'これはだいちさんです。だいちさんはエジプト人です。',
    targetRomaji: 'Kore wa Daichi-san desu. Daichi-san wa ejiputojin desu.',
    translationRu: 'Это Даити. Даити — из Египта.',
    acceptedKeywords: ['だいち', 'エジプト', 'daichi', 'ejiputo'],
  },
];

export interface JanaiChallenge {
  id: string;
  characterId: PortraitId;
  questionKana: string;
  questionRomaji: string;
  questionRu: string;
  isTrue: boolean;
  focusType: 'name' | 'job';
  wrongLabelKana: string;
  wrongLabelRu: string;
  correctLabelKana: string;
  correctLabelRu: string;
  fullAnswerKana: string;
  fullAnswerRomaji: string;
  fullAnswerRu: string;
}

export const JANAI_CHALLENGES: JanaiChallenge[] = [
  {
    id: 'jn-1',
    characterId: 'kim',
    questionKana: 'キムさんは せんせいですか？',
    questionRomaji: 'Kimu-san wa sensei desu ka?',
    questionRu: 'Ким — учитель?',
    isTrue: false,
    focusType: 'job',
    wrongLabelKana: 'せんせい',
    wrongLabelRu: 'учитель',
    correctLabelKana: 'いしゃ',
    correctLabelRu: 'врач',
    fullAnswerKana: 'いいえ、キムさんは せんせいじゃないです。いしゃです。',
    fullAnswerRomaji: 'Iie, Kimu-san wa sensei janai desu. Isha desu.',
    fullAnswerRu: 'Нет, Ким не учитель. Он врач.',
  },
  {
    id: 'jn-2',
    characterId: 'takeda',
    questionKana: 'たけださんは かいしゃいんですか？',
    questionRomaji: 'Takeda-san wa kaishain desu ka?',
    questionRu: 'Такеда — офисный работник?',
    isTrue: true,
    focusType: 'job',
    wrongLabelKana: 'かいしゃいん',
    wrongLabelRu: 'офисный работник',
    correctLabelKana: 'かいしゃいん',
    correctLabelRu: 'офисный работник',
    fullAnswerKana: 'はい、たけださんは かいしゃいんです。',
    fullAnswerRomaji: 'Hai, Takeda-san wa kaishain desu.',
    fullAnswerRu: 'Да, Такеда — офисный работник.',
  },
  {
    id: 'jn-3',
    characterId: 'maria',
    questionKana: 'このひとは ジュリさんですか？',
    questionRomaji: 'Kono hito wa Juri-san desu ka?',
    questionRu: 'Это Джули?',
    isTrue: false,
    focusType: 'name',
    wrongLabelKana: 'ジュリさん',
    wrongLabelRu: 'Джули',
    correctLabelKana: 'マリアさん',
    correctLabelRu: 'Мария',
    fullAnswerKana: 'いいえ、ジュリさんじゃないです。マリアさんです。',
    fullAnswerRomaji: 'Iie, Juri-san janai desu. Maria-san desu.',
    fullAnswerRu: 'Нет, это не Джули. Это Мария.',
  },
  {
    id: 'jn-4',
    characterId: 'julie',
    questionKana: 'ジュリさんは いしゃですか？',
    questionRomaji: 'Juri-san wa isha desu ka?',
    questionRu: 'Джули — врач?',
    isTrue: false,
    focusType: 'job',
    wrongLabelKana: 'いしゃ',
    wrongLabelRu: 'врач',
    correctLabelKana: 'しゅふ',
    correctLabelRu: 'домохозяйка',
    fullAnswerKana: 'いいえ、ジュリさんは いしゃじゃないです。しゅふです。',
    fullAnswerRomaji: 'Iie, Juri-san wa isha janai desu. Shufu desu.',
    fullAnswerRu: 'Нет, Джули не врач. Она домохозяйка.',
  },
  {
    id: 'jn-5',
    characterId: 'emily',
    questionKana: 'エミリーさんは はいゆうですか？',
    questionRomaji: 'Emirii-san wa haiyuu desu ka?',
    questionRu: 'Эмили — актриса?',
    isTrue: true,
    focusType: 'job',
    wrongLabelKana: 'はいゆう',
    wrongLabelRu: 'актриса',
    correctLabelKana: 'はいゆう',
    correctLabelRu: 'актриса',
    fullAnswerKana: 'はい、エミリーさんは はいゆうです。',
    fullAnswerRomaji: 'Hai, Emirii-san wa haiyuu desu.',
    fullAnswerRu: 'Да, Эмили — актриса.',
  },
  {
    id: 'jn-6',
    characterId: 'daichi',
    questionKana: 'だいちさんは がかですか？',
    questionRomaji: 'Daichi-san wa gaka desu ka?',
    questionRu: 'Даити — художник?',
    isTrue: false,
    focusType: 'job',
    wrongLabelKana: 'がか',
    wrongLabelRu: 'художник',
    correctLabelKana: 'けいさつかん',
    correctLabelRu: 'полицейский',
    fullAnswerKana: 'いいえ、だいちさんは がかじゃないです。けいさつかんです。',
    fullAnswerRomaji: 'Iie, Daichi-san wa gaka janai desu. Keisatsukan desu.',
    fullAnswerRu: 'Нет, Даити не художник. Он полицейский.',
  },
  {
    id: 'jn-7',
    characterId: 'ren',
    questionKana: 'レンさんは プログラマーですか？',
    questionRomaji: 'Ren-san wa puroguramaa desu ka?',
    questionRu: 'Рэн — программист?',
    isTrue: true,
    focusType: 'job',
    wrongLabelKana: 'プログラマー',
    wrongLabelRu: 'программист',
    correctLabelKana: 'プログラマー',
    correctLabelRu: 'программист',
    fullAnswerKana: 'はい、レンさんは プログラマーです。',
    fullAnswerRomaji: 'Hai, Ren-san wa puroguramaa desu.',
    fullAnswerRu: 'Да, Рэн — программист.',
  },
];
