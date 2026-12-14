import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-legal',
  imports: [Header, RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class Legal {}
