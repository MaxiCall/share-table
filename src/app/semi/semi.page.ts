import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

interface Badge {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-semi',
  templateUrl: './semi.page.html',
  styleUrls: ['./semi.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonCard, IonCardTitle, IonCardContent]
})
export class SemiPage implements OnInit {

  @Input() hostName: string = 'Marco';
  @Input() hostTitle: string = 'The Home Chef';
  @Input() avatarEmoji: string = '🧑‍🍳';
  @Input() level: string = 'Level 5 · Home Host';
  @Input() currentXp: number = 1520;
  @Input() nextLevelXp: number = 2000;
  @Input() nextLevelName: string = 'Peace Builder';

  @Input() foodBadges: Badge[] = [
    { icon: '🍝', label: 'Pasta master' },
    { icon: '🌱', label: 'Veg-friendly' },
    { icon: '♻️', label: 'Zero-waste' },
    { icon: '📍', label: 'Local hero' },
    { icon: '⭐', label: '4.9 · 32 meals' }
  ];

  @Input() verifications: string[] = ['ID', 'Food-safety', 'Home check'];

  constructor(private router: Router) { }

  ngOnInit() {
  }

  get progressPercent(): number {
    return Math.min(100, (this.currentXp / this.nextLevelXp) * 100);
  }

  get xpRemainingLabel(): string {
    return `${this.currentXp.toLocaleString('en-US')} / ${this.nextLevelXp.toLocaleString('en-US')} XP to ${this.nextLevelName}`;
  }
}