import { Injectable, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from '../services/language-service';
import { TranslationKey } from './translations';

/**
 * Setzt den Seitentitel aus dem `title` der Route (ein Übersetzungsschlüssel)
 * und aktualisiert ihn, sobald die Sprache gewechselt wird.
 */
@Injectable({ providedIn: 'root' })
export class TranslatedTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly lang = inject(LanguageService);
  private currentKey: TranslationKey = 'title.home';

  constructor() {
    super();
    effect(() => {
      this.lang.language();
      this.title.setTitle(this.lang.t(this.currentKey));
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.currentKey = (this.buildTitle(snapshot) as TranslationKey | undefined) ?? 'title.home';
    this.title.setTitle(this.lang.t(this.currentKey));
  }
}
