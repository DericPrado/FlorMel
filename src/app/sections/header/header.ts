import { Component, signal } from '@angular/core';
import { CONFEITARIA_INFO, getWhatsAppUrl } from '../../core/data/confeitaria.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly whatsappUrl = getWhatsAppUrl();
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
