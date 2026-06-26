import { Component, EventEmitter, Output } from '@angular/core';
export type Language = 'de' | 'en';

@Component({
  selector: 'app-language-switch',
  imports: [],
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.scss',
})
export class LanguageSwitch {
  activeLanguage: Language = 'de';

  @Output() languageChange = new EventEmitter<Language>();

  setLanguage(language: Language): void {
    if (this.activeLanguage === language) {
      return;
    }

    this.activeLanguage = language;
    this.languageChange.emit(language);
  }
}
