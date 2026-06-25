import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-socialmedia',
  imports: [],
  templateUrl: './socialmedia.html',
  styleUrl: './socialmedia.scss',
})
export class Socialmedia {
  @Input() direction: 'horizontal' | 'vertical' = 'horizontal';
}
