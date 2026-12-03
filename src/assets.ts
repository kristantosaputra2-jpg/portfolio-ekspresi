// Semua gambar ada di sini.
// Default: gambar diambil dari folder public/media (ikut tersimpan di repo GitHub, tidak tergantung web lain).
// Kalau mau pakai URL online asli, build dengan VITE_REMOTE_ASSETS=1.
const LOCAL = import.meta.env.VITE_REMOTE_ASSETS !== '1';
const local = (name: string, remote: string) => (LOCAL ? `./media/${name}` : remote);

const FIGMA = 'https://shrug-person-78902957.figma.site/_components/v2';
const higgs = (file: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F${file}.png&w=1280&q=85`;

// Karakter Tot: 10 ekspresi (folder public/media/tot). Ganti file di sana kalau mau ganti karakter.
export const TOT = {
  bangga: './media/tot/bangga.webp',
  ketawa: './media/tot/ketawa.webp',
  kaget: './media/tot/kaget.webp',
  mikir: './media/tot/mikir.webp',
  datar: './media/tot/muka-datar.webp',
  facepalm: './media/tot/facepalm.webp',
  marah: './media/tot/marah-lucu.webp',
  bingung: './media/tot/bingung.webp',
  nunjuk: './media/tot/menunjuk-kamera.webp',
  tepukJidat: './media/tot/tepuk-jidat.webp',
} as const;

export type Expression = keyof typeof TOT;

export const ABOUT_IMAGES = {
  moon: local('moon.png', `${FIGMA}/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png`),
  object: local('object.png', `${FIGMA}/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png`),
  lego: local('lego.png', `${FIGMA}/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png`),
  group: local('group.png', `${FIGMA}/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png`),
};

const GIF_NAMES = [
  'hero-space-voyage-preview-eECLH3Yc',
  'hero-codenest-preview-Cgppc2qV',
  'hero-vex-ventures-preview-BczMFIiw',
  'hero-stellar-ai-v2-preview-DjvxjG3C',
  'hero-asme-preview-B_nGDnTP',
  'hero-transform-data-preview-Cx5OU29N',
  'hero-vitara-preview-Cjz2QYyU',
  'hero-terra-preview-BFjrCr7T',
  'hero-skyelite-preview-DHaZIgUv',
  'hero-aethera-preview-DknSlcTa',
  'hero-designpro-preview-D8c5_een',
  'hero-stellar-ai-preview-D3HL6bw1',
  'hero-xportfolio-preview-D4A8maiC',
  'hero-orbit-web3-preview-BXt4OttD',
  'hero-nexora-preview-cx5HmUgo',
  'hero-evr-ventures-preview-DZxeVFEX',
  'hero-planet-orbit-preview-DWAP8Z1P',
  'hero-new-era-preview-CocuDUm9',
  'hero-wealth-preview-B70idl_u',
  'hero-luminex-preview-CxOP7ce6',
  'hero-celestia-preview-0yO3jXO8',
];

export const MARQUEE_IMAGES = GIF_NAMES.map((n, i) =>
  local(`marquee-${i + 1}.webp`, `https://motionsites.ai/assets/${n}.gif`),
);

export interface Project {
  number: string;
  category: string;
  name: string;
  col1: [string, string];
  col2: string;
}

const p = (key: string, file: string) => local(`${key}.webp`, higgs(file));

export const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Client',
    name: 'Nextlevel Studio',
    col1: [
      p('p1-a', 'hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db'),
      p('p1-b', 'hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8'),
    ],
    col2: p('p1-c', 'hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'),
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Aura Brand Identity',
    col1: [
      p('p2-a', 'hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f'),
      p('p2-b', 'hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1'),
    ],
    col2: p('p2-c', 'hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'),
  },
  {
    number: '03',
    category: 'Client',
    name: 'Solaris Digital',
    col1: [
      p('p3-a', 'hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f'),
      p('p3-b', 'hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b'),
    ],
    col2: p('p3-c', 'hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'),
  },
];
