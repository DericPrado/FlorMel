import { Component } from '@angular/core';

@Component({
  selector: 'app-abelhas',
  templateUrl: './abelhas.html',
  styleUrl: './abelhas.css',
})
export class Abelhas {
  protected readonly abelhas = [
    { id: 1, classe: 'bee--one' },
    { id: 2, classe: 'bee--two' },
    { id: 3, classe: 'bee--three' },
  ];
}
