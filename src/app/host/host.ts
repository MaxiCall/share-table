import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

interface HostTier {
  id: string;
  icon: string;
  title: string;
  code: string;              
  status: string;          
  unlocked: boolean;
  unlockLabel?: string;    
}

@Component({
  selector: 'app-arpa',
  templateUrl: './arpa.page.html',
  styleUrls: ['./arpa.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonCard, IonCardTitle, IonCardContent]
})
export class HostATablePage implements OnInit {

  @Input() userLevel: string = 'Your level: 2 · Regular';

  @Input() tiers: HostTier[] = [
    { id: 'picnic', icon: '🧺', title: 'Picnic', code: 'T1', status: 'available now', unlocked: true },
    { id: 'tasting', icon: '🍷', title: 'Tasting @ venue', code: 'T2', status: 'available now', unlocked: true },
    { id: 'potluck', icon: '🍲', title: 'Community potluck', code: 'T3', status: '', unlocked: false, unlockLabel: 'Reach Level 4 · Cook to unlock' },
    { id: 'home-dinner', icon: '🏠', title: 'Home dinner', code: 'T4', status: '', unlocked: false, unlockLabel: 'Reach Level 5 · Home Host to unlock' },
  ];

  constructor(private router: Router) { }

  ngOnInit() { }

  selectTier(tier: HostTier) {
    if (!tier.unlocked) return;
    this.router.navigate(['/host', tier.id]);
  }
}