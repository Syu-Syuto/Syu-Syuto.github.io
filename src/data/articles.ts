export type Article = {
  slug: string;
  title: string;
  excerpt?: string;
  draft?: boolean;
  unlisted?: boolean;
  publishedAt: string;
  // 同じ日に記事を追加した場合も前後・新着順を決められる番号。
  publicationOrder: number;
  tags: string[];
  // 記事一覧に表示するサムネイルと代替テキストは、新しい記事でも必須。
  image: string;
  imageAlt: string;
  featured?: {
    enabled: boolean;
    start?: string;
    end?: string;
    priority?: number;
  };
};

export const articles: Article[] = [
  {
    slug: 'making-of-tokitsuzuri',
    title: '時綴を作った話',
    excerpt: '写真を曲に合わせて並べるスライドショー制作ツール、時綴を作った話。',
    publishedAt: '2026-12-24',
    publicationOrder: 1,
    tags: ['ツール制作', '情報系'],
    image: '/images/tokitsuzuri.ico',
    imageAlt: '時綴のアプリアイコン',
  },
  {
    slug: 'ai-learning-roadmap',
    title: '大学生のための生成AI活用ロードマップ',
    excerpt: 'ChatGPTを基本に、対話・調査から制作・開発・外部連携・自動化まで。AIを講師役に、自分で使い道を見つけるための全11章の教材です。',
    publishedAt: '2026-12-07',
    publicationOrder: 1,
    tags: ['生成AI', '学習', '大学生活'],
    image: '/images/ai-learning-roadmap.svg',
    imageAlt: '知る、試す、作る、自分の課題を解くと進む生成AI活用ロードマップ',
  },
  {
    slug: 'diary-8',
    title: '日記#8',
    excerpt: '３Dプリンターが届いたり、QRコードキーホルダーを印刷したり、美研の人とこしびへ行ったり。11/24〜11/30の日記です。',
    publishedAt: '2026-11-30',
    publicationOrder: 1,
    tags: ['日記', '工作', '美術'],
    image: '/images/articles/diary-8/snacks.jpg',
    imageAlt: 'イベントでいただいたお菓子',
  },
  {
    slug: 'gakugei-freshman-guide',
    title: '新入生向け　学芸大の情報まとめ（とくに一年四月に必要な情報！）',
    excerpt: '東京学芸大学の新入生へ。B技での経験をもとに、先輩の探し方、履修登録、空きコマ、サークルやバイトの話をまとめました。',
    publishedAt: '2026-11-28',
    publicationOrder: 1,
    tags: ['大学生活'],
    image: '/images/art-viewer.jpg',
    imageAlt: '青い画面に眠った表情が映るテレビヘッドを被った人物',
  },
  {
    slug: 'diary-7',
    title: '日記#7',
    excerpt: '年賀状を描いたり、シフォンケーキを焼いたり、技術書典で本を買ったり。11/14〜11/23の日記です。',
    publishedAt: '2026-11-25',
    publicationOrder: 1,
    tags: ['日記', '料理', 'ゲーム'],
    image: '/images/articles/diary-7/cake.jpg',
    imageAlt: '型から外した焼きたてのシフォンケーキ',
  },
  {
    slug: 'diary-6',
    title: '日記#6',
    excerpt: 'ばらばらすぎる一週間。iPad探し、からたま丼、LINEスタンプ制作、ガチャと野菜たっぷりの鍋。11/5〜11/13の日記です。',
    publishedAt: '2026-11-13',
    publicationOrder: 1,
    tags: ['日記'],
    image: '/images/articles/diary-6/200755.webp',
    imageAlt: '卵と玉ねぎでとじた唐揚げをのせた丼',
  },
  {
    slug: 'rss-guide',
    title: 'このサイトの更新をRSSで受け取れます',
    excerpt: 'RSSとは何か、Feedlyでの登録方法、このサイトで受け取れる更新について。',
    publishedAt: '2026-11-05',
    publicationOrder: 10,
    tags: ['サイト案内'],
    image: '/images/rss-guide.svg',
    imageAlt: 'RSSのマークと「記事の更新を受け取る」という文字',
  },
  {
    slug: 'camera-basics',
    title: 'カメラの３値と基本用語',
    excerpt: '構図・光・ISO感度・シャッタースピード・F値。以前の写真講習４回分を、作例と一緒にまとめました。',
    publishedAt: '2026-11-05',
    publicationOrder: 3,
    tags: ['写真'],
    image: '/images/articles/camera-basics/note-0-01.jpg',
    imageAlt: '水平線の上に鳥居が立つ二分割構図の作例',
  },
  {
    slug: 'diary-5',
    title: '日記#5',
    excerpt: '小金井祭の展示準備、カメラ二台での撮影、美研の撤収。10/29〜11/4の日記です。',
    publishedAt: '2026-11-05',
    publicationOrder: 2,
    tags: ['日記', '美術', '写真'],
    image: '/images/articles/diary-5/fried-rice.jpg',
    imageAlt: '淡々の肉あんかけチャーハンとスープ',
  },
  {
    slug: 'how-i-use-open-classrooms',
    title: '空き教室検索ツールの私の使い方',
    excerpt: '何限まで空いているか、自分の時間割、次の授業の通知。東京学芸大学の空き教室検索ツールを普段どう使っているかまとめました。',
    publishedAt: '2026-11-05',
    publicationOrder: 1,
    tags: ['東京学芸大学', '空き教室検索', 'ツール制作'],
    image: '/images/articles/how-i-use-open-classrooms/next-class.jpg',
    imageAlt: '東京学芸大学の空き教室検索ツールに表示された、次の授業と教室の案内',
  },
  {
    slug: 'making-of-tv-head',
    title: 'TVヘッド「視聴者」を作った話',
    excerpt: '「見る側」と「見られる側」をテーマに、ブラウン管テレビを被れる作品にした話。',
    publishedAt: '2026-11-04',
    publicationOrder: 1,
    tags: ['美術', '工作', '情報系'],
    image: '/images/art-viewer.jpg',
    imageAlt: '青い画面に眠った表情が映るテレビヘッドを被った人物',
  },
  {
    slug: 'diary-4',
    title: '日記#4',
    excerpt: '試験結果が返ってきたり、課題管理ツールを作ったり、小金井祭に向けて展示制作を進めたり。',
    publishedAt: '2026-10-28',
    publicationOrder: 1,
    tags: ['日記', '工作'],
    image: '/images/articles/diary-4/ramen.webp',
    imageAlt: 'もやしと肉が盛られた赤いスープの一杯',
  },
  {
    slug: 'making-of-task-pocket',
    title: '課題管理ツール「Task Pocket」を作った',
    excerpt: '課題をカテゴリーで整理し、締切や進み具合を管理するツールを作りました。スマホとPCで同期して使えます。',
    publishedAt: '2026-10-22',
    publicationOrder: 1,
    tags: ['情報系', 'ツール制作', '課題管理'],
    image: '/images/task-pocket-thumbnail.png',
    imageAlt: 'Task Pocketのカテゴリー欄、課題の集計、検索と並び順を表示した画面',
  },
  {
    slug: 'diary-3',
    title: '日記#3',
    excerpt: 'ついに長すぎる休みが終わり大学が始まってしまいました。',
    publishedAt: '2026-10-19',
    publicationOrder: 1,
    tags: ['日記', '工作'],
    image: '/images/articles/diary-3/dr-pepper.webp',
    imageAlt: '制作中の机に置いたドクターペッパー',
  },
  {
    slug: 'diary-2',
    title: '日記#2',
    excerpt: 'Steamのセールでゲームを買ったり、展示制作で行き詰まったり、自転車で上野動物園まで行ったり。',
    publishedAt: '2026-10-10',
    publicationOrder: 1,
    tags: ['日記', '工作', 'ゲーム'],
    image: '/images/articles/diary-2/yakisoba.webp',
    imageAlt: '動物のイラストが描かれた紙の器に入った上野動物園の焼きそば',
  },
  {
    slug: 'making-of-shu-monooki',
    title: 'このホームページを作ってみた',
    excerpt: '先輩の個人サイトに触発されて、自分のツールや記録の置き場を作り始めた話。',
    publishedAt: '2026-09-17',
    publicationOrder: 1,
    tags: ['情報系', 'サイト制作', '記録'],
    image: '/images/homepage-thumbnail.png',
    imageAlt: '「しゅうの物置」トップページの画面',
  },
  {
    slug: 'making-of-kanji-test',
    title: '漢字テストを作る道具を作った',
    excerpt: '塾での漢字総テスト作りを少し楽にしたくて、AIと一緒にツールを作り直した話。',
    publishedAt: '2026-09-17',
    publicationOrder: 2,
    tags: ['教育', '情報系', 'ツール制作'],
    image: '/images/kanji-test-thumbnail.svg',
    imageAlt: '漢字小テスト作成ツールの入力画面と縦書きプレビューを表したイラスト',
  },
  {
    slug: 'tgu-open-classrooms-2026',
    title: '東京学芸大の空き教室を探せるページを作った',
    excerpt: '曜日と時限から空き教室の候補を探せる、非公式ツールを作った話。',
    publishedAt: '2026-09-18',
    publicationOrder: 1,
    tags: ['東京学芸大学', '空き教室検索', '情報系', 'ツール制作'],
    image: '/images/tgu-open-classrooms-thumbnail.svg',
    imageAlt: '東京学芸大学 空き教室検索の実画面をもとに、開講期・曜日・時限の選択と教室一覧を描いたサムネイル',
  },
  {
    slug: 'diary-1',
    title: '日記#1',
    excerpt: '大学用の自転車を買ったり、ブラウン管テレビを分解したり、謎メンツで飯を食べたりした一週間。',
    publishedAt: '2026-09-22',
    publicationOrder: 1,
    tags: ['日記', '工作'],
    image: '/images/articles/diary-1/monjayaki.webp',
    imageAlt: '鉄板の上で焼いているもんじゃ焼き',
  },
  {
    slug: 'making-of-kanji-checker',
    title: '未習漢字チェッカーを作った',
    excerpt: 'LLMを使わず、学年ごとの漢字データと昔ながらのプログラムで未習漢字を見つけるツールを作った話。',
    publishedAt: '2026-09-23',
    publicationOrder: 1,
    tags: ['教育', '情報系', 'ツール制作'],
    image: '/images/kanji-checker-thumbnail.svg',
    imageAlt: '未習漢字チェッカーの学年選択、文章入力欄、チェック結果を表した画面イメージ',
  },
];

export function getRecentArticles(items: Article[], limit = 6): Article[] {
  return items.filter(item => !item.unlisted).sort((a, b) => compareArticlesByDate(b, a)).slice(0, limit);
}

const compareArticlesByDate = (a: Article, b: Article) =>
  a.publishedAt.localeCompare(b.publishedAt) || a.publicationOrder - b.publicationOrder || a.slug.localeCompare(b.slug);

export function getRelatedArticles(items: Article[], current: Article, limit = 3): Article[] {
  const relevantTags = new Set(current.tags.filter((tag) => tag !== '記録'));
  if (relevantTags.size === 0) return [];

  return items
    .filter((candidate) => !candidate.unlisted && candidate.slug !== current.slug && candidate.tags.some((tag) => relevantTags.has(tag)))
    .sort((a, b) => compareArticlesByDate(b, a))
    .slice(0, limit);
}

export function getAdjacentArticles(items: Article[], current: Article): { previous?: Article; next?: Article } {
  const chronological = items.filter(item => !item.unlisted).sort(compareArticlesByDate);
  const index = chronological.findIndex(({ slug }) => slug === current.slug);
  if (index === -1) return {};

  return { previous: chronological[index - 1], next: chronological[index + 1] };
}

export function getFeaturedArticles(items: Article[], now = new Date()): Article[] {
  const today = now.toISOString().slice(0, 10);
  return items.filter(item => !item.unlisted).filter(({ featured }) =>
    featured?.enabled &&
    (!featured.start || featured.start <= today) &&
    (!featured.end || featured.end >= today)
  ).sort((a, b) => (a.featured?.priority ?? 999) - (b.featured?.priority ?? 999));
}
