import { Component, Input, inject } from '@angular/core';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-socialmedia',
  imports: [],
  templateUrl: './socialmedia.html',
  styleUrl: './socialmedia.scss',
})
export class Socialmedia {
  protected readonly lang = inject(LanguageService);

  @Input() direction: 'horizontal' | 'vertical' = 'horizontal';
}
