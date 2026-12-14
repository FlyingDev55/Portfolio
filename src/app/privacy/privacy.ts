import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-privacy',
  imports: [Header, RouterLink],
  templateUrl: './privacy.html',
  styleUrl: '../legal/legal.scss',
})
export class Privacy {}
