// ============================================================
//  content.js — كل كلام الموقع وإعداداته في الملف ده
//  عشان تغيّر أي كلمة في الموقع، غيّرها هنا بس.
//  الفيديوهات نفسها بتيجي من قوايم التشغيل على يوتيوب.
// ============================================================

import siteData from './content/site.json'
import toolsData from './content/tools.json'

// الكلام بتاع الموقع (الاسم، الصورة، الإيميل، السوشيال، العملاء)
// بيتعدّل من لوحة التحكم (Pages CMS) أو من ملف src/content/site.json
export const site = siteData

// ============================================================
//  أقسام الشغل — كل قسم مربوط بقايمة أو أكتر على يوتيوب
//  format: 'vertical' للريلز الطولي، 'wide' للفيديو العريض
//  showTitles: لو false الكروت بتظهر صورة بس من غير اسم
//  limit: كام فيديو يظهر في الأول قبل زرار "Show all"
// ============================================================

const medicalSource = site.medicalPlaylist?.trim() || ''
const medicalId = medicalSource.match(/(?:^|[?&]list=)(PL[\w-]{8,62})(?:[&#]|$)/)?.[1]

export const sections = [
  {
    id: 'ai-videos',
    title: 'AI-Powered Production',
    text: 'AI-generated assets, edited, animated and finished by hand.',
    format: 'vertical',
    showTitles: false,
    limit: 12,
    // القسم ده متقسم لجزئين، كل جزء ليه قايمة أو أكتر على يوتيوب
    groups: [
      {
        title: 'Talking Head Videos',
        showTitles: false,
        playlists: [
          'PLASYYwpnsN_Q', // Ai talking Head Videos
          'PLXI2naR6X-X8', // Appweba
        ],
      },
      {
        title: 'Motion Ads',
        showTitles: false,
        playlists: [
          'PLAduxqfQ8kN4', // Ai 3D Motion Graphics
          'PLY_Se-8p81hc', // Reel Montage (Saroo)
          'PLGsBqB3JFZXM', // Yafta
        ],
      },
    ],
    playlists: [],
    emptyText: 'New AI videos are coming soon.',
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    text: 'Land and property promos with maps, tracking and motion.',
    format: 'vertical',
    showTitles: false,
    limit: 12,
    playlists: ['PLLcARe012Agc'], // Real Estate Edit
  },
  ...(medicalId ? [{
    id: 'medical-videos',
    title: 'Medical Videos',
    text: 'Video editing for doctors and healthcare professionals.',
    format: 'vertical',
    showTitles: false,
    limit: 12,
    playlists: [medicalId],
  }] : []),
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    text: 'Explainers, app promos, characters, intros and logo animation.',
    format: 'wide',
    showTitles: true,
    limit: 9,
    playlists: [
      'PLLopgL6Pi-56FPgLPourOhQir9uZkujAZ', // Motion Graphic
      'PLLopgL6Pi-55SzBJ6e9mC7RqoLcXudin0', // Intro & Logo animation
    ],
  },
  {
    id: 'saas-ui',
    title: 'SaaS & UI Animation',
    text: 'Product launches and UI walkthroughs for software.',
    format: 'wide',
    showTitles: true,
    limit: 6,
    playlists: ['PLSpWHOhGt600'], // Saas and Ui Animation
  },
]

// ============================================================
//  الشريط المتحرك اللي فوق (بدل الشوريل)
//  كل كليب = ملف 6 ثواني في public/strip/<ID>.mp4 + صورة <ID>.jpg
//  الـ ID هو ID الفيديو على يوتيوب، ولما حد يدوس على الكليب بيفتح الفيديو كامل بالصوت.
//  speed: سرعة الحركة (بكسل في الثانية). لما الماوس يقف عليه بيسرع 3.5 مرة.
//  الكليبات بتظهر ورا بعض بالترتيب ده من غير عناوين.
// ============================================================
export const reelStrip = {
  speed: 55,
  // الترتيب هنا هو ترتيب الكليبات في الشريط. الأغلبية لازم تبقى Talking Head.
  // Talking Head (7) · Medical (1) · Motion Ads (3 بس) · Real Estate (2)
  clips: [
    'LiKd42yCPYI', // Talking Head (AI)
    'pDH1IZV-wAg', // Medical Video 03
    'EFi-4nCIaQ0', // Talking Head (Appweba)
    '3byVMjeuxTc', // Motion Ad (AI, AirPods)
    'ZOHkwFmI5gQ', // Talking Head (AI)
    'OaPTzo9v4t8', // Talking Head (Appweba)
    'SRTe4mpKMrc', // Real Estate (Mahdia Land)
    'gEQZpPDTP0M', // Talking Head (Appweba)
    'CFX5OxztbZM', // Motion Ad (Saroo, Bean to Cup)
    'hn7HqlCwQA0', // Talking Head (Appweba)
    'qhqAHLdBtBg', // Talking Head (Appweba)
    'KVCu3p8dnJE', // Real Estate (Land Tracking)
    '1eAxJEflKZA', // Motion Ad (AI, product photos)
  ],
}

// فيديوهات موجودة في القوايم بس مش عايزها تظهر في الموقع
export const hiddenVideos = [
  'AWOY8uthlOo', // Showreel (بيظهر فوق لوحده)
  '1QgH3PuIY6Q', // PayPal logo (unofficial)
  'AVdTQggJef4', // Google logo (unofficial)
  'CrTboWOXEso', // Ja3an logo
  'SLpoHQlviUI', // Private
  '2s0e3JMZzlk', // مدن الشمال: الثامنيل لسه القديم
]

// أسماء أنضف من أسامي يوتيوب. أي فيديو مش هنا هياخد اسمه من يوتيوب.
export const titles = {
  'pDH1IZV-wAg': 'Medical Video 03',
  '5SYyzwHZaFs': 'Medical Video 02',
  'PaP3lM9-u8A': 'Medical Video 01',
  KjwmQhobNWg: 'Tawreed X',
  VccaelewgHs: 'Coffeekies',
  WBiafT8Qeg8: 'Al Khaleejia Real Estate',
  UWeN4siUcWg: 'Resalty',
  '0EuMS29dnHQ': 'Kayank',
  '8J-hzzEmkmY': 'Granny Egypt',
  'CNB-6Wblxug': 'Engix',
  'mSxoHvUG-Xo': 'Mqdak',
  dppUgrEXuC8: 'Rapimix',
  KrTZDfKujdQ: 'Jam3ty App',
  '2s0e3JMZzlk': 'Northern Cities',
  nfLCAsPhfeE: 'Engix',
  '9xcPQktto8E': 'Mr. Hatem',
  CeLfP44DlcY: 'Alaa Helal',
  lf4lLEo4w9E: 'Travel Bag',
  vYQjP9hFgnw: 'Lahset Mokh',
  '1hVTpXPEDzc': 'Ja3aN',
  fwcF3W9cgkk: 'MediWeb',
  // AI 3D Motion Graphics
  WqObP1CrwLE: 'Turn Your App Into a Story',
  '51Czo0FNZ30': "Your Brand's Video Factory",
  '3byVMjeuxTc': 'One Product, Different Ad Creatives',
  d9nPkW8C4zM: 'Make Your Brand Launch Move',
  ZyjzswUvEMg: 'Your Service Needs a Better Explanation',
  '1eAxJEflKZA': 'Turn Your Product Photos Into Motion Ads',
  // Real Estate
  oMMqgNFmf90: 'Empty Land to Tower',
  '74ELybJThg4': '4 Photos to Drone Video',
  // Reel Montage
  CFX5OxztbZM: 'Saroo: Bean to Cup',
  'wDMqE-IIjCU': 'Saroo Coffee',
}

// كلمة صغيرة تحت كل فيديو (اختياري)
export const tags = {
  KjwmQhobNWg: 'Explainer',
  VccaelewgHs: 'Brand promo',
  WBiafT8Qeg8: 'Real estate',
  UWeN4siUcWg: 'App promo',
  '0EuMS29dnHQ': 'Character',
  '8J-hzzEmkmY': 'Character',
  'CNB-6Wblxug': 'Explainer',
  'mSxoHvUG-Xo': 'App promo',
  dppUgrEXuC8: 'Character',
  KrTZDfKujdQ: 'App promo',
  nfLCAsPhfeE: 'Logo animation',
  '9xcPQktto8E': 'Logo animation',
  CeLfP44DlcY: 'Logo animation',
  lf4lLEo4w9E: 'Intro',
  vYQjP9hFgnw: 'Intro',
  '1hVTpXPEDzc': 'UI animation',
  fwcF3W9cgkk: 'Teaser',
}

// ============================================================
//  صفحة AI Tools: بتتعدّل من لوحة التحكم أو من src/content/tools.json
// ============================================================
export const tools = toolsData.tools
