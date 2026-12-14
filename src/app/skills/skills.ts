import { Component, inject } from '@angular/core';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly lang = inject(LanguageService);
}
