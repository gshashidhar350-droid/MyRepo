import { Component } from '@angular/core';
import { Header } from './header/header.js';
import { CatNavigation} from './cat-navigation/cat-navigation.js';

@Component({
  selector: 'app-home',
  imports: [CatNavigation, Header],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
