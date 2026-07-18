import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

interface TableBadge {
  icon: string;
  label: string;
}

interface TableListing {
  id: string;
  title: string;
  schedule: string;
  tierCode: string;
  tierColor: 'green' | 'teal' | 'orange';
  badges: TableBadge[];
}

@Component({
  selector: 'app-mappa',
  templateUrl: './mappa.page.html',
  styleUrls: ['./mappa.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonCard, IonCardTitle, IonCardContent]
})
export class MappaPage implements OnInit {

  @Input() locationLabel: string = 'Cascia · matched to your taste';

  @Input() tables: TableListing[] = [
    {
      id: 'sunset-picnic',
      title: 'Sunset Picnic & Bruschetta',
      schedule: 'Sat 18:00 · Piazzale · 4 seats',
      tierCode: 'T1 OPEN',
      tierColor: 'green',
      badges: [
        { icon: '🌱', label: 'Vegan' },
        { icon: '🌾', label: 'GF' }
      ]
    },
    {
      id: 'olive-oil-tasting',
      title: 'Umbrian Olive-Oil Tasting',
      schedule: 'Sun 11:00 · Frantoio · 6 seats',
      tierCode: 'T2 VENUE',
      tierColor: 'teal',
      badges: [
        { icon: '🍷', label: 'Tasting' },
        { icon: '📍', label: 'Local' }
      ]
    },
    {
      id: 'amina-syrian-table',
      title: "Amina's Syrian Heritage Table",
      schedule: 'Sun 19:30 · Home · 5 seats',
      tierCode: 'T4 HOME',
      tierColor: 'orange',
      badges: [
        { icon: '🌙', label: 'Halal' },
        { icon: '🌍', label: 'Heritage' }
      ]
    }
  ];

  constructor(private router: Router) { }

  ngOnInit() { }

  openTable(table: TableListing) {
    this.router.navigate(['/dettagli-tavolo', table.id]);
  }

  openFilters() {
    console.log('Abrir filtros');
  }
}