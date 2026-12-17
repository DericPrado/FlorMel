import { Component, signal } from '@angular/core';
import { CONFEITARIA_INFO } from '../../core/data/confeitaria.data';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-cardapio',
  imports: [NgOptimizedImage],
  templateUrl: './cardapio.html',
  styleUrl: './cardapio.css',
})
export class Cardapio {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly fotosComErro = signal<Record<string, boolean>>({});

  protected marcarFotoErro(id: string): void {
    this.fotosComErro.update((atual) => ({ ...atual, [id]: true }));
  }
}
