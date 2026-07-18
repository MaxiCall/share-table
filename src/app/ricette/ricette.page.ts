import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardContent, IonCardTitle } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

interface MenuItem {
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-ricette',
  templateUrl: './ricette.page.html',
  styleUrls: ['./ricette.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonCard, IonCardContent, IonCardTitle]
})
export class RicettePage implements OnInit {
  ingredienti = '';
  textareaHeight = 100;
  maxHeight = 300;

  eyebrow = 'Discover';
  emoji = '🍽️';
  title = "🍲 Za'atar & Kibbeh Night";
  host = 'Amina';
  hostLevel = 'Lv5 Home Host';
  badges = [
    { icon: '☪️', label: 'Halal' },
    { icon: '🥗', label: 'Veg option' },
    { icon: '🌶️', label: 'Mild' },
    { icon: '🏠', label: 'Homemade' },
  ];
  menuItems: MenuItem[] = [
    { title: 'Muhammara & warm bread', subtitle: 'Walnut · red pepper · pomegranate' },
    { title: 'Kibbeh + freekeh salad', subtitle: 'Contains: wheat, nuts' },
    { title: 'Rose & pistachio semolina', subtitle: 'Contains: dairy, nuts' },
  ];
  seatsLeft = 8;

  get imgHeight(): string {
    return Math.min(this.textareaHeight, this.maxHeight) + 'px';
  }

  onInput(event?: Event) {
    const textarea = event?.target as HTMLTextAreaElement;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = textarea.scrollHeight * 1.7;
      textarea.style.height = Math.min(newHeight, this.maxHeight) + 'px';
      textarea.style.overflowY = newHeight > this.maxHeight ? 'auto' : 'hidden';
      this.textareaHeight = newHeight;
    }
  }

  constructor(private router: Router) {}

  ngOnInit() {}

  navigateToFarmer(farmerId: string) {
    this.router.navigate(['/mappa'], { queryParams: { activeFarmer: farmerId } });
  }

  goToDettagliRicette(id: string) {
    this.router.navigate(['/dettagli-ricette', id]);
  }
}