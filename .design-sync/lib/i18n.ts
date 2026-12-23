// The app's own strings, as src/i18n/index.ts loads them, but always starting in
// English: the app's language detector would make a design follow the viewer's browser.
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../../src/i18n/en.json';
import tw from '../../src/i18n/tw.json';
import vn from '../../src/i18n/vn.json';
import mm from '../../src/i18n/mm.json';
import id from '../../src/i18n/id.json';

i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  initAsync: false,
  resources: {
    en: { translation: en },
    tw: { translation: tw },
    vn: { translation: vn },
    mm: { translation: mm },
    id: { translation: id },
  },
  interpolation: { escapeValue: false },
});
