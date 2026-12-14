import { Component, inject } from '@angular/core';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-me',
  imports: [],
  templateUrl: './me.html',
  styleUrl: './me.scss',
})
export class Me {
  protected readonly lang = inject(LanguageService);
}
