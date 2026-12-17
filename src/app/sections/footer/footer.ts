import { Component } from '@angular/core';
import { CONFEITARIA_INFO } from '../../core/data/confeitaria.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly currentYear = new Date().getFullYear();
}
