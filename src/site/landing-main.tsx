import ReactDOM from 'react-dom/client';
import { SiteI18nProvider } from './siteI18n';
import Landing from './Landing';
import '../scoped.css';

// Landing page entry (#160). The engine embed itself is lazy-loaded inside
// Landing → HeroDesktop, keeping this entry lean (§7.7 budget).
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <SiteI18nProvider lang={document.documentElement.lang === 'zh' ? 'zh' : 'en'}>
    <Landing />
  </SiteI18nProvider>
);
