import { Component, signal } from '@angular/core';
import { CONFEITARIA_INFO } from '../../core/data/confeitaria.data';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-sobre',
  imports: [NgOptimizedImage],
  templateUrl: './sobre.html',
  styleUrl: './sobre.css',
})
export class Sobre {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly fotoIndisponivel = signal(false);

  protected readonly valores = [
    {
      titulo: 'Produção em pequenos lotes',
      texto: 'Cada receita é feita sob encomenda, respeitando o ponto certo e o frescor de cada docinho.',
    },
    {
      titulo: 'Ingredientes selecionados',
      texto: 'Cuidado na escolha de cada insumo para entregar sabor equilibrado e textura macia.',
    },
    {
      titulo: 'Atendimento próximo',
      texto: 'Conversa direta pelo WhatsApp para alinhar sabores, quantidades e data de entrega.',
    },
  ];

  protected onFotoErro(): void {
    this.fotoIndisponivel.set(true);
  }
}
