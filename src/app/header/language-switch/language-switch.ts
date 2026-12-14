import { Component, inject } from '@angular/core';
import { Language, LanguageService } from '../../services/language-service';

@Component({
  selector: 'app-language-switch',
  imports: [],
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.scss',
})
export class LanguageSwitch {
  protected readonly languageService = inject(LanguageService);

  setLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }
}
