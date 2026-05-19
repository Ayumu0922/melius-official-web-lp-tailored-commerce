import { useEffect, useState } from 'react';
import {
  CartIcon,
  ChevronRightIcon,
  CloseIcon,
  FooterColumn,
  IconButton,
  ImagePanel,
  MenuIcon,
  NavTextLink,
  NewsletterField,
  OutlineLink,
  PageShell,
  ProductCard,
  ScriptMark,
  SearchIcon,
  SolidLink,
  TextButton,
  Wordmark,
} from './components/ui';

const pexels = (id: number, width: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&q=86`;

type Panel = 'menu' | 'search' | 'cart' | null;
type Locale = 'en' | 'ja';
type ThemeMode = 'light' | 'dark';
type Localized = Record<Locale, string>;

const localeStorageKey = 'melius-official-web-lp-tailored-commerce-locale';
const themeStorageKey = 'melius-official-web-lp-tailored-commerce-theme';

function getPreviewParam(keys: string[]) {
  if (typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);

  for (const key of keys) {
    const value = params.get(key);

    if (value) {
      return value;
    }
  }

  return null;
}

const copy = {
  en: {
    brand: 'VARNO',
    mark: 'A',
    announcement: 'Sign up for the newsletter - 10% off your first order',
    region: 'USD / EN',
    menu: 'Menu',
    close: 'Close',
    search: 'Search',
    cart: 'Cart',
    account: 'Account',
    languageToggle: 'JP',
    themeLight: 'Light',
    themeDark: 'Dark',
    nav: ['Summer 2026 Men', 'Summer 2026 Women', 'Winter 2025 Men', 'Winter 2025 Women', 'Accessories', 'Our Story', 'Blog'],
    hero: {
      label: 'New Collection SS26',
      men: 'Men',
      women: 'Women',
      lead: 'Discover the new collection: tailored ease, natural linen, and precise summer silhouettes',
    },
    models: {
      left: 'Models',
      right: 'Our best sellers',
      name: 'Riva',
      body:
        'The Riva is Atelier Varno\'s extra-slim chino, cut with a tapered line, a relaxed hip, and a narrow hem. For SS26 it appears in compact gabardine, washed sartorial denim, and travel-weight linen blends for warm city days.',
      cta: 'Discover the model',
      fit: 'Extra-slim fit',
      men: 'Men',
      women: 'Women',
    },
    capsule: {
      title: 'Atelier advanced',
      text: 'Chino, five-pocket, and workwear shapes in a rounded summer silhouette. Cotton bull, exclusive garment washes, and quiet tailoring details.',
      cta: 'Shop now',
    },
    editorial: {
      left: 'Editorial shoot',
      men: 'Men SS26',
      latest: 'Latest arrivals',
      discover: 'Discover the new collection',
      next: 'Next',
    },
    archive: {
      cta: 'Explore archive',
      script: 'Varno Archive',
    },
    about: {
      label: 'Est. 1974',
      title: 'About us',
      text: 'From a small tailoring room near the coast to an international sample wardrobe, Atelier Varno blends artisanal tradition with modern ease for trousers, jackets, and everyday uniform pieces.',
      cta: 'About us',
      words: ['Authentic,', 'Free,', 'Elegant.'],
    },
    service: {
      label: 'Personal shopper',
      title: 'For you',
      body: 'Book a dedicated video appointment and review seasonal looks with a stylist. Choose immediately or save the selection and complete the order whenever it suits you.',
      cta: 'Book on WhatsApp',
    },
    searchPanel: {
      title: 'Search',
      srOnly: 'Search products',
      placeholder: 'Search products...',
      links: ['Riva', 'Milano linen', 'Field jackets', 'Summer chinos'],
    },
    cartPanel: {
      title: 'Cart',
      empty: 'Your cart is empty.',
      checkout: 'Checkout',
    },
    newsletter: {
      title: 'Newsletter',
      text: 'Get 10% off your first order now',
      firstName: 'First Name',
      email: 'Email',
      submit: 'Sign Up',
    },
    footer: {
      agency: 'Agency',
      guide: 'Buying Guide',
      privacy: 'Privacy and Use',
      agencyLinks: ['About us', 'History', 'Contacts'],
      guideLinks: ['Returns & Refunds', 'Shipping', 'Payments', 'Personal Shopper'],
      privacyLinks: ['Privacy Infos', 'Cookie Policy', 'Terms & Conditions', 'Preferences'],
      copyright: 'Copyright 2026 VARNO',
      credit: 'Powered by Melius',
    },
  },
  ja: {
    brand: 'VARNO',
    mark: 'A',
    announcement: 'ニュースレター登録で初回注文が10%オフ',
    region: 'USD / JA',
    menu: 'メニュー',
    close: '閉じる',
    search: '検索',
    cart: 'カート',
    account: 'アカウント',
    languageToggle: 'EN',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    nav: ['2026夏 メンズ', '2026夏 ウィメンズ', '2025冬 メンズ', '2025冬 ウィメンズ', 'アクセサリー', 'ストーリー', 'ブログ'],
    hero: {
      label: '新作コレクション SS26',
      men: 'メンズ',
      women: 'ウィメンズ',
      lead: '自然なリネン、端正な仕立て、夏のための軽やかなシルエットを揃えました',
    },
    models: {
      left: 'モデル',
      right: 'ベストセラー',
      name: 'Riva',
      body:
        'Rivaは、すっきりしたテーパードライン、ゆとりのあるヒップ、細い裾幅で仕立てたエクストラスリムチノ。SS26ではギャバジン、ウォッシュドデニム、軽いリネンブレンドで展開します。',
      cta: 'モデルを見る',
      fit: 'Extra-slim fit',
      men: 'メンズ',
      women: 'ウィメンズ',
    },
    capsule: {
      title: 'Atelier advanced',
      text: 'チノ、5ポケット、ワークウェアを丸みのある夏のシルエットで。コットンブル、独自の洗い加工、控えめな仕立てのディテール。',
      cta: '購入する',
    },
    editorial: {
      left: 'エディトリアル',
      men: 'メンズ SS26',
      latest: '最新入荷',
      discover: '新作コレクションを見る',
      next: '次へ',
    },
    archive: {
      cta: 'アーカイブを見る',
      script: 'Varno Archive',
    },
    about: {
      label: 'Est. 1974',
      title: 'ブランド',
      text: '海沿いの小さな仕立て室から始まったサンプルブランド。Atelier Varnoは職人の伝統と現代的な軽さを合わせ、パンツ、ジャケット、日々のユニフォームを提案します。',
      cta: '詳しく見る',
      words: ['Authentic,', 'Free,', 'Elegant.'],
    },
    service: {
      label: 'パーソナルショッパー',
      title: 'For you',
      body: '専任スタイリストとのビデオ相談で、季節のルックを確認できます。その場で選ぶことも、あとで見返して注文することもできます。',
      cta: 'WhatsAppで予約',
    },
    searchPanel: {
      title: '検索',
      srOnly: '商品を検索',
      placeholder: '商品を検索...',
      links: ['Riva', 'ミラノ リネン', 'フィールドジャケット', 'サマーチノ'],
    },
    cartPanel: {
      title: 'カート',
      empty: 'カートは空です。',
      checkout: 'チェックアウト',
    },
    newsletter: {
      title: 'ニュースレター',
      text: '初回注文が10%オフ',
      firstName: '名',
      email: 'メール',
      submit: '登録する',
    },
    footer: {
      agency: 'ブランド',
      guide: '購入ガイド',
      privacy: 'プライバシー',
      agencyLinks: ['会社概要', 'ヒストリー', 'お問い合わせ'],
      guideLinks: ['返品と返金', '配送', 'お支払い', 'パーソナルショッパー'],
      privacyLinks: ['プライバシー情報', 'Cookieポリシー', '利用規約', '設定'],
      copyright: 'Copyright 2026 VARNO',
      credit: 'Powered by Melius',
    },
  },
};

const heroImage = pexels(4048183, 2400);

const modelGroups = {
  men: ['Riva', 'New Port', 'Torino', 'Chile'],
  women: ['New York Carrot', 'New York', 'Easy', 'Chile', 'Malibu'],
};

const editorialProducts = [
  {
    idBase: 'editorial-riva-city',
    model: 'Rivacity',
    title: {
      en: 'Riva City Icon Flex men\'s chino pants in cotton linen cavalry slim fit',
      ja: 'Riva City Icon Flex メンズ コットンリネンキャバリー スリムチノ',
    },
    description: { en: 'Slim summer chino in cotton linen cavalry.', ja: 'コットンリネンキャバリーのスリムチノ。' },
    price: '$345.00',
    image: pexels(18031036, 1200),
  },
  {
    idBase: 'editorial-livia-shirt',
    model: 'Livia',
    title: {
      en: 'Livia women\'s shirt in linen viscose canvas with botanical pattern',
      ja: 'Livia ウィメンズ リネンビスコース ボタニカルシャツ',
    },
    description: { en: 'Short sleeve shirt in a linen viscose canvas.', ja: 'リネンビスコースキャンバスの半袖シャツ。' },
    price: '$255.00',
    image: pexels(36752735, 1200),
  },
  {
    idBase: 'editorial-field-jacket',
    model: 'M74 Jacket',
    title: {
      en: 'Field jacket in stretch twill with relaxed utility pockets',
      ja: 'ストレッチツイルのリラックスフィールドジャケット',
    },
    description: { en: 'Light field jacket with utility pockets.', ja: 'ユーティリティポケット付きの軽いジャケット。' },
    price: '$545.00',
    image: pexels(18088797, 1200),
  },
];

const latestProducts = [
  {
    idBase: 'product-riva-white',
    model: 'Riva Icon Flex',
    title: { en: 'Riva Icon Flex men\'s chino pants in linen cotton twill regular fit', ja: 'Riva Icon Flex メンズ リネンコットンツイル レギュラーフィット' },
    description: { en: 'White linen cotton trouser.', ja: '白のリネンコットントラウザー。' },
    price: '$355.00',
    image: pexels(18031036, 1200),
  },
  {
    idBase: 'product-riva-sand',
    model: 'Riva Icon Flex',
    title: { en: 'Riva Icon Flex men\'s chino pants in washed summer gabardine', ja: 'Riva Icon Flex メンズ ウォッシュドサマーギャバジン' },
    description: { en: 'Sand gabardine trouser.', ja: 'サンドカラーのギャバジントラウザー。' },
    price: '$355.00',
    image: pexels(18031037, 1200),
  },
  {
    idBase: 'product-torino-olive',
    model: 'Torino',
    title: { en: 'Torino relaxed chino pants in lightweight green cavalry cloth', ja: 'Torino 軽量グリーンキャバリー リラックスチノ' },
    description: { en: 'Olive cavalry chino.', ja: 'オリーブのキャバリーチノ。' },
    price: '$325.00',
    image: pexels(18088797, 1200),
  },
  {
    idBase: 'product-cargo-brown',
    model: 'Cargo Studio',
    title: { en: 'Cargo Studio trousers in compact cotton canvas wide fit', ja: 'Cargo Studio コンパクトコットンキャンバス ワイドフィット' },
    description: { en: 'Brown cotton canvas cargo.', ja: 'ブラウンのコットンキャンバスカーゴ。' },
    price: '$385.00',
    image: pexels(20511149, 1200),
  },
  {
    idBase: 'product-newport-blue',
    model: 'New Port',
    title: { en: 'New Port chino pants in lightweight washed blue linen', ja: 'New Port 軽量ウォッシュドブルーリネン チノ' },
    description: { en: 'Blue washed linen chino.', ja: 'ブルーのウォッシュドリネンチノ。' },
    price: '$345.00',
    image: pexels(19514232, 1200),
  },
];

const archiveImages = [
  pexels(19275852, 900),
  pexels(19319823, 900),
  pexels(20511136, 900),
  pexels(2343695, 900),
  pexels(10034127, 900),
  pexels(17585056, 900),
  pexels(20868093, 900),
  pexels(9136336, 900),
];

function readInitialLocale(): Locale {
  const requested = getPreviewParam(['locale', 'lang', 'language', 'melius_locale']);

  if (requested === 'ja' || requested === 'en') {
    return requested;
  }

  const stored = window.localStorage.getItem(localeStorageKey);
  return stored === 'ja' || stored === 'en' ? stored : 'en';
}

function readInitialTheme(): ThemeMode {
  const requested = getPreviewParam(['theme', 'themeMode', 'colorScheme', 'melius_theme']);

  if (requested === 'light' || requested === 'dark') {
    return requested;
  }

  const stored = window.localStorage.getItem(themeStorageKey);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function Header({
  locale,
  theme,
  onOpenMenu,
  onOpenSearch,
  onOpenCart,
  onToggleLocale,
  onToggleTheme,
}: {
  locale: Locale;
  theme: ThemeMode;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}) {
  const c = copy[locale];

  return (
    <>
      <div data-melius-ui-id="announcement-bar" className="relative z-40 grid h-10 grid-cols-[44px_1fr_72px] items-center border-b border-[#d8d8d5] bg-white px-3 text-[9px] uppercase leading-none text-[#050505] dark:border-white/10 dark:bg-[#10100e] dark:text-[#f7f4ed] md:h-8 md:grid-cols-[1fr_auto_1fr] md:px-3 md:text-[10px]">
        <div className="order-1 justify-self-start md:order-2 md:justify-self-center">
          <ScriptMark href="#top" data-melius-ui-id="script-mark">
            {c.mark}
          </ScriptMark>
        </div>
        <a href="#footer" data-melius-ui-id="announcement-link" className="order-2 justify-self-center whitespace-nowrap transition hover:text-[#ff5031] md:order-1 md:justify-self-start">
          {c.announcement}
        </a>
        <button data-melius-ui-id="region-language-button" data-melius-ui-role="button" type="button" className="order-3 hidden justify-self-end bg-transparent text-[12px] uppercase leading-none transition hover:text-[#ff5031] md:inline-flex">
          <span className="mr-2 text-[#ff5031]">•</span>
          {c.region}
          <ChevronRightIcon />
        </button>
      </div>

      <header data-melius-ui-id="public-header" data-melius-ui-role="nav" className="sticky top-0 z-40 border-b border-[#d8d8d5] bg-[#f2f2f0]/95 text-[#050505] backdrop-blur dark:border-white/10 dark:bg-[#10100e]/95 dark:text-[#f7f4ed]">
        <div className="relative h-[56px] px-3 md:h-12">
          <nav data-melius-ui-id="desktop-primary-nav" data-melius-ui-role="nav" className="hidden h-full items-center gap-[17px] md:flex">
            {c.nav.map((item, index) => (
              <NavTextLink key={item} href="#collection" data-melius-ui-id={`desktop-nav-${index + 1}`}>
                {item}
              </NavTextLink>
            ))}
          </nav>

          <div className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-1 md:hidden">
            <IconButton label={c.menu} type="button" onClick={onOpenMenu} data-melius-ui-id="mobile-menu-open" data-melius-ui-role="button">
              <MenuIcon />
            </IconButton>
            <TextButton type="button" onClick={onOpenMenu} data-melius-ui-id="mobile-menu-open-text" data-melius-ui-role="button">
              {c.menu}
            </TextButton>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-[60%]">
            <Wordmark href="#top" data-melius-ui-id="wordmark">
              {c.brand}
            </Wordmark>
          </div>

          <div data-melius-ui-id="desktop-utility-nav" data-melius-ui-role="nav" className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-5 md:flex">
            <TextButton type="button" onClick={onOpenSearch} data-melius-ui-id="desktop-search" data-melius-ui-role="button">
              {c.search}
            </TextButton>
            <NavTextLink href="#journal" data-melius-ui-id="desktop-blog">
              Blog
            </NavTextLink>
            <TextButton type="button" data-melius-ui-id="desktop-account" data-melius-ui-role="button">
              {c.account}
            </TextButton>
            <TextButton type="button" onClick={onOpenCart} data-melius-ui-id="desktop-cart" data-melius-ui-role="button">
              {c.cart}
            </TextButton>
            <TextButton type="button" onClick={onToggleLocale} data-melius-ui-id="desktop-language-toggle" data-melius-ui-role="button">
              {c.languageToggle}
            </TextButton>
            <TextButton
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Dark mode active' : 'Light mode active'}
              aria-pressed="true"
              data-melius-ui-id="desktop-theme-toggle"
              data-melius-ui-role="button"
            >
              {theme === 'dark' ? c.themeLight : c.themeDark}
            </TextButton>
          </div>

          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-3 md:hidden">
            <IconButton label={c.search} type="button" onClick={onOpenSearch} data-melius-ui-id="mobile-search-button" data-melius-ui-role="button">
              <SearchIcon />
            </IconButton>
            <TextButton type="button" onClick={onOpenCart} data-melius-ui-id="mobile-cart-button" data-melius-ui-role="button">
              {c.cart}
            </TextButton>
          </div>
        </div>
        <div data-melius-ui-id="mobile-search-strip" className="border-t border-[#d8d8d5] bg-[#f2f2f0] px-4 py-4 dark:border-white/10 dark:bg-[#10100e] md:hidden">
          <button type="button" onClick={onOpenSearch} data-melius-ui-id="mobile-search-input-button" data-melius-ui-role="button" className="flex h-[42px] w-full items-center justify-between border border-[#d8d8d5] bg-white px-3 text-left text-[14px] leading-none text-[#8c8c88] dark:border-white/15 dark:bg-[#191916] dark:text-[#b8b3aa]">
            <span>{c.searchPanel.placeholder}</span>
            <SearchIcon />
          </button>
        </div>
      </header>
    </>
  );
}

function GarmentSketch({ label, active, uiId }: { label: string; active?: boolean; uiId: string }) {
  return (
    <button data-melius-ui-id={uiId} data-melius-ui-role="button" type="button" className={`group grid min-h-[92px] place-items-center border-x border-transparent px-2 py-2 text-center transition hover:text-[#ff5031] ${active ? 'text-[#050505] dark:text-[#f7f4ed]' : 'text-[#777773] dark:text-[#878277]'}`}>
      <span className="relative block h-[45px] w-[32px]" aria-hidden="true">
        <span className="absolute left-[7px] top-0 h-[42px] w-[8px] border border-current/20 border-b-0" />
        <span className="absolute right-[7px] top-0 h-[42px] w-[8px] border border-current/20 border-b-0" />
        <span className="absolute left-[8px] top-1 h-2 w-4 border-t border-current/20" />
        <span className="absolute left-[2px] top-5 h-px w-8 bg-[#ff5031]/45" />
      </span>
      <span className="text-[12px] uppercase leading-none">{label}</span>
    </button>
  );
}

function MobileMenu({
  locale,
  theme,
  onClose,
  onOpenSearch,
  onOpenCart,
  onToggleLocale,
  onToggleTheme,
}: {
  locale: Locale;
  theme: ThemeMode;
  onClose: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}) {
  const c = copy[locale];

  return (
    <div data-melius-ui-id="mobile-menu-panel" data-melius-ui-role="panel" className="fixed inset-0 z-[90] animate-panel-drop bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:hidden">
      <div className="relative h-16 border-b border-current/12 px-4">
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <TextButton type="button" onClick={onClose} data-melius-ui-id="mobile-menu-close" data-melius-ui-role="button">
            {c.close}
          </TextButton>
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Wordmark href="#top" data-melius-ui-id="mobile-menu-wordmark">
            {c.brand}
          </Wordmark>
        </div>
      </div>
      <div className="grid grid-cols-2 border-b border-current/12 text-[12px] uppercase leading-none">
        <button data-melius-ui-id="mobile-language-toggle" data-melius-ui-role="button" type="button" onClick={onToggleLocale} className="h-11 border-r border-current/12 bg-transparent text-center transition hover:text-[#ff5031]">
          {c.languageToggle}
        </button>
        <button
          data-melius-ui-id="mobile-theme-toggle"
          data-melius-ui-role="button"
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Dark mode active' : 'Light mode active'}
          aria-pressed="true"
          className="h-11 bg-transparent text-center transition hover:text-[#ff5031]"
        >
          {theme === 'dark' ? c.themeLight : c.themeDark}
        </button>
      </div>
      <nav data-melius-ui-id="mobile-menu-links" data-melius-ui-role="nav" className="grid divide-y divide-current/12 text-[18px] font-bold uppercase leading-none">
        {c.nav.map((item, index) => (
          <a key={item} href="#collection" data-melius-ui-id={`mobile-nav-${index + 1}`} className="flex min-h-[56px] items-center justify-between px-5 transition hover:text-[#ff5031]">
            <span>{item}</span>
            <ChevronRightIcon />
          </a>
        ))}
      </nav>
      <div className="mt-6 flex gap-4 px-5">
        <SolidLink href="#collection" data-melius-ui-id="mobile-menu-search-link" onClick={onOpenSearch}>
          {c.search}
        </SolidLink>
        <OutlineLink href="#collection" data-melius-ui-id="mobile-menu-cart-link" onClick={onOpenCart}>
          {c.cart}
        </OutlineLink>
      </div>
    </div>
  );
}

function SearchPanel({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const c = copy[locale];

  return (
    <div data-melius-ui-id="search-panel" data-melius-ui-role="panel" className="fixed inset-x-0 top-0 z-[95] animate-panel-drop bg-white px-5 pb-7 pt-5 text-[#050505] shadow-2xl shadow-black/10 dark:bg-[#151512] dark:text-[#f7f4ed] md:left-auto md:right-6 md:top-6 md:w-[28rem] md:px-6">
      <div className="flex items-center justify-between">
        <h2 data-melius-ui-id="search-title" className="text-[18px] font-extrabold uppercase leading-none">
          {c.searchPanel.title}
        </h2>
        <IconButton label={c.close} type="button" onClick={onClose} data-melius-ui-id="search-close" data-melius-ui-role="button">
          <CloseIcon />
        </IconButton>
      </div>
      <label className="mt-7 block">
        <span className="sr-only">{c.searchPanel.srOnly}</span>
        <input data-melius-ui-id="search-input" className="h-12 w-full border border-current/18 bg-transparent px-4 text-[15px] leading-none outline-none placeholder:text-current/[0.45]" placeholder={c.searchPanel.placeholder} />
      </label>
      <div data-melius-ui-id="search-suggestions" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[12px] uppercase leading-none">
        {c.searchPanel.links.map((link) => (
          <a key={link} href="#collection" className="transition hover:text-[#ff5031]">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function CartPanel({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const c = copy[locale];

  return (
    <aside data-melius-ui-id="cart-panel" data-melius-ui-role="panel" className="fixed bottom-0 right-0 top-0 z-[95] animate-panel-drop w-full bg-white px-6 py-6 text-[#050505] shadow-2xl shadow-black/10 dark:bg-[#151512] dark:text-[#f7f4ed] md:w-[26rem]">
      <div className="flex items-center justify-between">
        <h2 data-melius-ui-id="cart-title" className="text-[18px] font-extrabold uppercase leading-none">
          {c.cartPanel.title}
        </h2>
        <IconButton label={c.close} type="button" onClick={onClose} data-melius-ui-id="cart-close" data-melius-ui-role="button">
          <CloseIcon />
        </IconButton>
      </div>
      <p data-melius-ui-id="cart-empty-copy" className="mt-12 text-[14px] leading-[1.45]">
        {c.cartPanel.empty}
      </p>
      <button data-melius-ui-id="cart-checkout" data-melius-ui-role="button" type="button" className="mt-8 h-11 w-full bg-[#222222] text-[12px] font-medium uppercase leading-none text-white transition hover:bg-[#ff5031] dark:bg-[#f7f4ed] dark:text-[#10100e] dark:hover:bg-[#ff5031] dark:hover:text-white">
        {c.cartPanel.checkout}
      </button>
    </aside>
  );
}

export default function App() {
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePanel(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function toggleLocale() {
    setLocale((current) => (current === 'en' ? 'ja' : 'en'));
  }

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }

  const c = copy[locale];
  const footerColumns = [
    { id: 'footer-agency', title: c.footer.agency, links: c.footer.agencyLinks },
    { id: 'footer-guide', title: c.footer.guide, links: c.footer.guideLinks },
    { id: 'footer-privacy', title: c.footer.privacy, links: c.footer.privacyLinks },
  ];

  return (
    <PageShell data-melius-ui-id="page" data-melius-ui-role="background">
      <Header
        locale={locale}
        theme={theme}
        onOpenMenu={() => setActivePanel('menu')}
        onOpenSearch={() => setActivePanel('search')}
        onOpenCart={() => setActivePanel('cart')}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
      />

      <section id="top" data-melius-ui-id="hero-section" data-melius-ui-role="section" className="relative h-[609px] overflow-hidden bg-[#d8d2c8] text-white md:h-[765px]">
        <img
          data-melius-ui-id="hero-image"
          data-melius-ui-role="image"
          src={heroImage}
          width="2400"
          height="1600"
          alt={locale === 'en' ? 'Models in pale summer tailoring walking through a garden' : '庭を歩く淡い夏のテーラリングを着たモデル'}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_43%] brightness-[1.08] saturate-[1.04] animate-image-drift"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/34 via-black/10 to-transparent" />
        <div data-melius-ui-id="hero-copy" className="absolute bottom-[342px] left-6 z-10 animate-fade-lift md:bottom-[394px]">
          <h1 data-melius-ui-id="hero-title" className="max-w-[13rem] text-[22px] font-extrabold uppercase leading-[0.96] tracking-[0.01em] text-white md:max-w-none md:text-[24px]">
            {c.hero.label}
          </h1>
        </div>
        <div data-melius-ui-id="hero-actions" className="absolute bottom-[316px] right-6 z-10 flex gap-2 md:bottom-[394px] md:right-6">
          <OutlineLink href="#collection" data-melius-ui-id="hero-men-cta" data-melius-ui-role="button">
            {c.hero.men}
          </OutlineLink>
          <OutlineLink href="#collection" data-melius-ui-id="hero-women-cta" data-melius-ui-role="button">
            {c.hero.women}
          </OutlineLink>
        </div>
        <p data-melius-ui-id="hero-lead" className="absolute bottom-10 left-6 z-10 max-w-[16rem] text-[15px] font-medium leading-[1.15] text-white md:bottom-4 md:max-w-[34rem] md:text-[16px]">
          {c.hero.lead}
        </p>
      </section>

      <section data-melius-ui-id="models-section" data-melius-ui-role="section" className="bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed]">
        <div data-melius-ui-id="models-label-row" className="grid h-12 grid-cols-2 items-center border-y border-[#d8d8d5] px-3 text-[12px] uppercase leading-none text-[#ff5031] dark:border-white/10">
          <p data-melius-ui-id="models-label-left">{c.models.left}</p>
          <p data-melius-ui-id="models-label-right" className="justify-self-end">
            {c.models.right}
          </p>
        </div>
        <div data-melius-ui-id="models-grid" className="grid md:min-h-[646px] md:grid-cols-[26%_48%_26%]">
          <div data-melius-ui-id="model-copy-panel" data-melius-ui-role="panel" className="border-b border-[#d8d8d5] px-5 py-7 dark:border-white/10 md:border-b-0 md:border-r md:py-5">
            <h2 data-melius-ui-id="model-title" className="text-[23px] font-extrabold uppercase leading-none">
              {c.models.name}
            </h2>
            <p data-melius-ui-id="model-description" className="mt-7 max-w-[22rem] text-[14px] leading-[1.25] md:text-[13px]">
              {c.models.body}
            </p>
            <div className="mt-7">
              <OutlineLink href="#collection" data-melius-ui-id="model-cta" data-melius-ui-role="button">
                {c.models.cta}
              </OutlineLink>
            </div>
          </div>
          <div data-melius-ui-id="model-image-panel" className="relative min-h-[390px] px-8 py-8 md:min-h-[646px] md:px-8 md:py-5">
            <ImagePanel uiId="model-main-image" src={pexels(18031036, 1700)} alt={locale === 'en' ? 'Linen trouser detail beside a summer pool' : '夏のプールサイドで見るリネントラウザー'} />
            <div data-melius-ui-id="model-image-caption" className="absolute inset-x-0 bottom-[76px] text-center text-white md:bottom-[128px]">
              <p className="text-[20px] uppercase leading-none drop-shadow-sm">{c.models.name}</p>
              <p className="mt-4 font-display text-[36px] leading-none drop-shadow-sm md:text-[50px]">{c.models.fit}</p>
            </div>
          </div>
          <div data-melius-ui-id="model-selector-panel" data-melius-ui-role="panel" className="grid grid-cols-2 border-y border-[#d8d8d5] text-center dark:border-white/10 md:border-y-0 md:border-l">
            <div className="border-r border-[#d8d8d5] py-3 dark:border-white/10">
              <p data-melius-ui-id="model-selector-men-title" className="mb-3 text-[12px] uppercase leading-none">
                {c.models.men}
              </p>
              {modelGroups.men.map((item, index) => (
                <GarmentSketch key={item} label={item} active={index === 0} uiId={`model-men-${index + 1}`} />
              ))}
            </div>
            <div className="py-3">
              <p data-melius-ui-id="model-selector-women-title" className="mb-3 text-[12px] uppercase leading-none">
                {c.models.women}
              </p>
              {modelGroups.women.map((item, index) => (
                <GarmentSketch key={item} label={item} active={index === 0} uiId={`model-women-${index + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-melius-ui-id="capsule-section" data-melius-ui-role="section" className="grid bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:grid-cols-[49%_51%]">
        <div className="min-h-[460px] p-3 md:min-h-[724px]">
          <ImagePanel uiId="capsule-image" src={pexels(20511149, 1900)} alt={locale === 'en' ? 'Model in relaxed tailoring near terracotta architecture' : 'テラコッタ建築のそばでリラックスした仕立てを着たモデル'} />
        </div>
        <div data-melius-ui-id="capsule-copy" className="flex min-h-[320px] flex-col justify-center px-8 pb-10 pt-6 md:min-h-[724px] md:px-[4vw] md:pt-0">
          <h2 data-melius-ui-id="capsule-title" className="text-[20px] font-extrabold uppercase leading-none">
            {c.capsule.title}
          </h2>
          <p data-melius-ui-id="capsule-text" className="mt-6 max-w-[34rem] text-[13px] leading-[1.25] md:text-[14px]">
            {c.capsule.text}
          </p>
          <div className="mt-5">
            <SolidLink href="#collection" data-melius-ui-id="capsule-cta" data-melius-ui-role="button">
              {c.capsule.cta}
            </SolidLink>
          </div>
        </div>
      </section>

      <section id="journal" data-melius-ui-id="editorial-section" data-melius-ui-role="section" className="bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed]">
        <div data-melius-ui-id="editorial-label-row" className="grid h-16 grid-cols-2 items-start border-y border-[#d8d8d5] px-3 pt-3 text-[12px] uppercase leading-none text-[#ff5031] dark:border-white/10">
          <p>{c.editorial.left}</p>
          <p className="justify-self-end">{c.editorial.men}</p>
        </div>
        <div data-melius-ui-id="editorial-product-row" data-melius-ui-role="list" className="scrollbar-none grid auto-cols-[76vw] grid-flow-col gap-[7vw] overflow-x-auto px-11 pb-20 pt-8 md:auto-cols-[26.6vw] md:gap-[7.5vw]">
          {editorialProducts.map((product) => (
            <ProductCard
              key={product.idBase}
              idBase={product.idBase}
              model={product.model}
              title={product.title[locale]}
              description={product.description[locale]}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
        <div data-melius-ui-id="latest-label-row" className="grid h-12 grid-cols-2 items-center border-y border-[#d8d8d5] px-3 text-[12px] uppercase leading-none text-[#ff5031] dark:border-white/10">
          <p>{c.editorial.men}</p>
          <p className="justify-self-end">{c.editorial.latest}</p>
        </div>
        <div id="collection" data-melius-ui-id="latest-header" className="grid h-[118px] grid-cols-[1fr_auto] items-end px-3 pb-7">
          <h2 data-melius-ui-id="latest-title" className="text-[20px] font-normal uppercase leading-none md:text-[21px]">
            {c.editorial.discover}
          </h2>
          <button data-melius-ui-id="latest-next" data-melius-ui-role="button" type="button" className="bg-transparent text-[12px] uppercase leading-none transition hover:text-[#ff5031]">
            {c.editorial.next}
          </button>
        </div>
        <div data-melius-ui-id="latest-product-rail" data-melius-ui-role="list" className="scrollbar-none grid auto-cols-[68vw] grid-flow-col gap-3 overflow-x-auto px-3 pb-16 md:auto-cols-[17.9vw]">
          {latestProducts.map((product) => (
            <ProductCard
              key={product.idBase}
              idBase={product.idBase}
              model={product.model}
              title={product.title[locale]}
              description={product.description[locale]}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </section>

      <section data-melius-ui-id="archive-section" data-melius-ui-role="section" className="relative bg-[#f2f2f0] px-8 py-10 text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:px-[4.8vw]">
        <div data-melius-ui-id="archive-image-grid" data-melius-ui-role="list" className="grid grid-cols-2 gap-x-[8vw] gap-y-10 border-x border-[#d8d8d5] px-4 py-6 dark:border-white/10 md:grid-cols-4 md:gap-x-[5.8vw] md:px-0">
          {archiveImages.map((image, index) => (
            <div key={image} data-melius-ui-id={`archive-image-${index + 1}`} data-melius-ui-role="image" className="aspect-[5/6] overflow-hidden bg-[#ded9d0]">
              <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 transition hover:scale-[1.018]" />
            </div>
          ))}
        </div>
        <p data-melius-ui-id="archive-script" className="pointer-events-none absolute left-1/2 top-6 w-[86vw] -translate-x-1/2 rotate-[-4deg] text-center font-display text-[64px] font-bold italic leading-[0.85] text-[#ff5031] md:top-8 md:text-[160px]">
          {c.archive.script}
        </p>
        <div className="mt-4 text-center">
          <OutlineLink href="#footer" data-melius-ui-id="archive-cta" data-melius-ui-role="button">
            {c.archive.cta}
          </OutlineLink>
        </div>
      </section>

      <section data-melius-ui-id="about-section" data-melius-ui-role="section" className="border-y border-[#d8d8d5] bg-[#f2f2f0] text-[#050505] dark:border-white/10 dark:bg-[#10100e] dark:text-[#f7f4ed]">
        <div data-melius-ui-id="about-label-row" className="grid h-8 grid-cols-2 items-center border-b border-[#d8d8d5] px-3 text-[12px] uppercase leading-none text-[#ff5031] dark:border-white/10">
          <p>{c.about.title}</p>
          <p className="justify-self-end">{c.about.label}</p>
        </div>
        <div data-melius-ui-id="about-grid" className="grid md:grid-cols-[49%_51%]">
          <div className="h-[360px] md:h-[460px]">
            <ImagePanel uiId="about-image" src={pexels(18088797, 1800)} alt={locale === 'en' ? 'Tailored summer outfit in neutral architecture' : 'ニュートラルな建築の中の夏の仕立て'} />
          </div>
          <div data-melius-ui-id="about-copy" className="grid content-center gap-6 px-6 py-8 md:grid-cols-[1fr_15rem] md:px-6 md:py-0">
            <div>
              <p data-melius-ui-id="about-text" className="max-w-[34rem] text-[13px] leading-[1.25] md:text-[14px]">
                {c.about.text}
              </p>
              <div className="mt-6">
                <OutlineLink href="#footer" data-melius-ui-id="about-cta" data-melius-ui-role="button">
                  {c.about.cta}
                </OutlineLink>
              </div>
            </div>
            <div data-melius-ui-id="about-words" className="font-display text-[44px] leading-[0.95] md:text-[52px]">
              {c.about.words.map((word) => (
                <p key={word}>{word}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-melius-ui-id="service-section" data-melius-ui-role="section" className="grid bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:grid-cols-[49%_51%]">
        <div className="h-[380px] md:h-[540px]">
          <ImagePanel uiId="service-image" src={pexels(19514232, 1800)} alt={locale === 'en' ? 'Personal styling appointment with relaxed summer garments' : '夏の服を合わせるパーソナルスタイリング'} />
        </div>
        <div data-melius-ui-id="service-copy" className="grid content-center px-6 py-10 md:px-[5vw]">
          <p data-melius-ui-id="service-label" className="text-[12px] uppercase leading-none text-[#ff5031]">
            {c.service.label}
          </p>
          <h2 data-melius-ui-id="service-title" className="mt-5 text-[22px] font-extrabold uppercase leading-none">
            {c.service.title}
          </h2>
          <p data-melius-ui-id="service-body" className="mt-6 max-w-[34rem] text-[14px] leading-[1.35]">
            {c.service.body}
          </p>
          <div className="mt-7">
            <SolidLink href="#footer" data-melius-ui-id="service-cta" data-melius-ui-role="button">
              {c.service.cta}
            </SolidLink>
          </div>
        </div>
      </section>

      <footer id="footer" data-melius-ui-id="footer" data-melius-ui-role="section" className="bg-[#f2f2f0] px-6 py-9 text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:px-10">
        <div className="grid gap-10 md:grid-cols-[22rem_1fr] md:gap-[12vw]">
          <div data-melius-ui-id="newsletter-panel" data-melius-ui-role="form">
            <h2 data-melius-ui-id="newsletter-title" className="text-[18px] font-extrabold uppercase leading-none">
              {c.newsletter.title}
            </h2>
            <p data-melius-ui-id="newsletter-text" className="mt-4 text-[13px] leading-none">
              {c.newsletter.text}
            </p>
            <div className="mt-7 grid gap-4">
              <NewsletterField data-melius-ui-id="newsletter-first-name" label={c.newsletter.firstName} />
              <NewsletterField data-melius-ui-id="newsletter-email" label={c.newsletter.email} type="email" placeholder={c.newsletter.email} />
            </div>
            <button data-melius-ui-id="newsletter-submit" data-melius-ui-role="button" type="button" className="mt-5 h-10 w-full bg-[#222222] text-[12px] font-medium uppercase leading-none text-white transition hover:bg-[#ff5031] dark:bg-[#f7f4ed] dark:text-[#10100e] dark:hover:bg-[#ff5031] dark:hover:text-white">
              {c.newsletter.submit}
            </button>
          </div>
          <div data-melius-ui-id="footer-link-grid" className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <FooterColumn key={column.id} data-melius-ui-id={column.id} title={column.title} links={column.links} />
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 border-t border-[#d8d8d5] pt-6 dark:border-white/10 md:grid-cols-[1fr_auto_auto] md:items-end">
          <Wordmark href="#top" data-melius-ui-id="footer-wordmark">
            {c.brand}
          </Wordmark>
          <p data-melius-ui-id="copyright" className="text-[11px] uppercase leading-none text-current/60">
            {c.footer.copyright}
          </p>
          <a href="#top" data-melius-ui-id="site-credit" className="text-[11px] uppercase leading-none text-current/60 transition hover:text-[#ff5031]">
            {c.footer.credit}
          </a>
        </div>
      </footer>

      {activePanel === 'menu' ? (
        <MobileMenu
          locale={locale}
          theme={theme}
          onClose={() => setActivePanel(null)}
          onOpenSearch={() => setActivePanel('search')}
          onOpenCart={() => setActivePanel('cart')}
          onToggleLocale={toggleLocale}
          onToggleTheme={toggleTheme}
        />
      ) : null}
      {activePanel === 'search' ? <SearchPanel locale={locale} onClose={() => setActivePanel(null)} /> : null}
      {activePanel === 'cart' ? <CartPanel locale={locale} onClose={() => setActivePanel(null)} /> : null}
    </PageShell>
  );
}
