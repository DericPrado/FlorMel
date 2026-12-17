import { Component } from '@angular/core';
import { Abelhas } from './shared/abelhas/abelhas';
import { Header } from './sections/header/header';
import { Hero } from './sections/hero/hero';

@Component({
  selector: 'app-root',
  imports: [Abelhas, Header, Hero],
  templateUrl: './app.html',
})
export class App {}
