import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONFEITARIA_INFO, getWhatsAppUrl } from '../../core/data/confeitaria.data';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly info = CONFEITARIA_INFO;
  protected readonly whatsappUrl = getWhatsAppUrl();
}
