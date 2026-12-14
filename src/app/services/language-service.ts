import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';
import { TRANSLATIONS, TranslationKey } from '../i18n/translations';

export type Language = 'de' | 'en';

/** Text, der in beiden Sprachen gepflegt wird (z. B. Projekt- oder Feedback-Daten). */
export type LocalizedText = Record<Language, string>;

const STORAGE_KEY = 'portfolio-language';

@Service()
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  private readonly currentLanguage = signal<Language>(this.readInitialLanguage());

  readonly language = this.currentLanguage.asReadonly();
  readonly dictionary = computed(() => TRANSLATIONS[this.currentLanguage()]);

  constructor() {
    this.document.documentElement.lang = this.currentLanguage();
  }

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    this.document.documentElement.lang = language;

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // localStorage nicht verfügbar (z. B. privater Modus): Sprache gilt nur für diese Sitzung.
    }
  }

  /** Übersetzter Text zum Schlüssel in der aktiven Sprache. */
  t(key: TranslationKey): string {
    return this.dictionary()[key];
  }

  /** Wählt aus einem zweisprachigen Text die aktive Sprache aus. */
  pick(text: LocalizedText): string {
    return text[this.currentLanguage()];
  }

  private readInitialLanguage(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored === 'de' || stored === 'en') {
        return stored;
      }
    } catch {
      // ignorieren
    }

    return 'de';
  }
}
