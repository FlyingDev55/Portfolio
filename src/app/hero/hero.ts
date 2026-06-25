import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Socialmedia } from '../socialmedia/socialmedia';

@Component({
  selector: 'app-hero',
  imports: [Header, Socialmedia],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {}
