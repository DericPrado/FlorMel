import { Component, computed, signal } from '@angular/core';
import { CONFEITARIA_INFO, getWhatsAppUrl } from '../../core/data/confeitaria.data';

@Component({
  selector: 'app-como-encomendar',
  templateUrl: './como-encomendar.html',
  styleUrl: './como-encomendar.css',
})
export class ComoEncomendar {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly minDate = this.calcularDataMinimaISO(this.info.antecedenciaMinimaDias);
  protected readonly minDateFormatada = this.formatarDataBR(this.minDate);

  protected readonly dataEscolhida = signal<string>(this.minDate);
  protected readonly saboresSelecionados = signal<string[]>([]);
  protected readonly quantidadesPorSabor = signal<Record<string, number | null>>({});

  protected readonly dataValida = computed(() => {
    const data = this.dataEscolhida();
    return Boolean(data) && data >= this.minDate;
  });

  protected readonly totalDocinhos = computed(() => {
    const quantidades = this.quantidadesPorSabor();
    return this.saboresSelecionados().reduce((soma, sabor) => {
      const qtd = quantidades[sabor];
      return soma + (qtd && qtd > 0 ? qtd : 0);
    }, 0);
  });

  protected readonly mensagemWhatsApp = computed(() => {
    const dataBR = this.dataValida()
      ? this.formatarDataBR(this.dataEscolhida())
      : this.minDateFormatada;

    const sabores = this.saboresSelecionados();
    const quantidades = this.quantidadesPorSabor();

    if (sabores.length === 0) {
      return `Olá! Vim pelo site da ${this.info.nome} e gostaria de fazer uma encomenda de docinhos para o dia ${dataBR}.`;
    }

    const itensFormatados = sabores.map((sabor) => {
      const qtd = quantidades[sabor];
      return qtd && qtd > 0 ? `${sabor} (${qtd} un.)` : sabor;
    });

    const total = this.totalDocinhos();
    const trechoTotal =
      sabores.length > 1 && total > 0 ? ` Total: ${total} docinhos.` : '';

    return `Olá! Vim pelo site da ${this.info.nome} e gostaria de fazer uma encomenda de docinhos para o dia ${dataBR}. Sabores: ${itensFormatados.join(', ')}.${trechoTotal}`;
  });

  protected readonly whatsappUrl = computed(() => {
    if (!this.dataValida()) return null;
    return getWhatsAppUrl(this.mensagemWhatsApp());
  });

  protected onDataChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.dataEscolhida.set(input.value);
  }

  protected toggleSabor(nome: string): void {
    const jaSelecionado = this.saboresSelecionados().includes(nome);

    if (jaSelecionado) {
      this.saboresSelecionados.update((lista) => lista.filter((item) => item !== nome));
      this.quantidadesPorSabor.update((mapa) => {
        const { [nome]: _, ...resto } = mapa;
        return resto;
      });
    } else {
      this.saboresSelecionados.update((lista) => [...lista, nome]);
      this.quantidadesPorSabor.update((mapa) => ({ ...mapa, [nome]: null }));
    }
  }

  protected isSaborSelecionado(nome: string): boolean {
    return this.saboresSelecionados().includes(nome);
  }

  protected getQuantidade(sabor: string): string {
    const valor = this.quantidadesPorSabor()[sabor];
    return valor && valor > 0 ? String(valor) : '';
  }

  protected onQuantidadeChange(sabor: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    const numero = Number.parseInt(input.value, 10);
    const valorValido = !Number.isNaN(numero) && numero > 0 ? Math.min(numero, 9999) : null;

    this.quantidadesPorSabor.update((mapa) => ({
      ...mapa,
      [sabor]: valorValido,
    }));
  }

  private calcularDataMinimaISO(diasAntecedencia: number): string {
    const data = new Date();
    data.setDate(data.getDate() + diasAntecedencia);
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }

  private formatarDataBR(dataISO: string): string {
    const [ano, mes, dia] = dataISO.split('-');
    if (!ano || !mes || !dia) return '';
    return `${dia}/${mes}/${ano}`;
  }
}
