import { defaultLocale, type Locale } from '../../shared/system-messages/index.ts';

// Page text for the guardrails page. System messages stay in shared/system-messages.
const en = {
  title: 'Lit Agent Guardrails',
  tagline: 'Security guardrails for AI-assisted Lit + TypeScript development.',
  cta: 'Use this template',
  cards: {
    csp: {
      title: 'Strict CSP',
      description: 'Only your own scripts run; inline scripts are blocked.',
    },
    trustedTypes: {
      title: 'Trusted Types',
      description: 'Raw strings cannot be written into the page as HTML.',
    },
    supply: {
      title: 'Supply-chain safeguards',
      description: 'Exact versions, 7-day minimum age, install scripts disabled.',
    },
    container: {
      title: 'Hardened dev container',
      description: 'Runs as non-root with all capabilities dropped.',
    },
  },
};

const zhTW: typeof en = {
  title: '打造更安全的網頁應用程式',
  tagline: '為 AI 輔助開發設下資安護欄的 Lit + TypeScript 樣板。',
  cta: '使用此樣板',
  cards: {
    csp: {
      title: '內容安全政策',
      description: '嚴格的預設政策有助於防止跨網站指令碼攻擊。',
    },
    trustedTypes: {
      title: 'Trusted Types',
      description: '確保傳入敏感 DOM 接收端的值經過安全處理。',
    },
    supply: {
      title: '供應鏈安全',
      description: '妥善管理相依性套件與建置流程。',
    },
    container: {
      title: '隔離式開發環境',
      description: '開發工作在受限制的容器裡進行，降低影響你電腦的風險。',
    },
  },
};

const byLocale: Record<Locale, typeof en> = { 'en': en, 'zh-TW': zhTW };
const contents = new Map(Object.entries(byLocale));
const { [defaultLocale]: fallback } = byLocale;

export const contentFor = (lang: string): typeof en => contents.get(lang) ?? fallback;
