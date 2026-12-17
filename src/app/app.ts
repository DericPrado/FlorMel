import { Component } from '@angular/core';
import { Abelhas } from './shared/abelhas/abelhas';
import { Header } from './sections/header/header';
import { Hero } from './sections/hero/hero';
import { Cardapio } from './sections/cardapio/cardapio';
import { Sobre } from './sections/sobre/sobre';
import { ComoEncomendar } from './sections/como-encomendar/como-encomendar';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Abelhas, Header, Hero, Cardapio, Sobre, ComoEncomendar, Footer],
  templateUrl: './app.html',
})
export class App { }
