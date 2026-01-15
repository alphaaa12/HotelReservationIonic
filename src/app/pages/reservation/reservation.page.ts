import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';

interface Hotel {
  id: number;
  name: string;
  city: string;
  price: number; // DT/nuit
}

@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
  ],
})
export class ReservationPage {
  arrivalDate = '';
  departureDate = '';

  error = '';
  searchDone = false;

  // Exemple de données d’hôtels
  private hotels: Hotel[] = [
    { id: 1, name: 'Nalouti Hotel', city: 'Tunis', price: 80 },
    { id: 2, name: 'El Mouradi', city: 'Hammamet', price: 120 },
    { id: 3, name: 'Royal Azur', city: 'Sousse', price: 100 },
  ];

  availableHotels: Hotel[] = [];

  constructor() {}

  search() {
    this.error = '';
    this.searchDone = false;

    // Vérifications de base
    if (!this.arrivalDate || !this.departureDate) {
      this.error = 'Veuillez saisir les deux dates.';
      return;
    }

    if (this.arrivalDate > this.departureDate) {
      this.error = "La date de départ doit être après la date d'arrivée.";
      return;
    }

    // Ici tu peux mettre ta vraie logique (appel API, etc.)
    // Pour l’exemple on retourne tous les hôtels comme "disponibles"
    this.availableHotels = this.hotels;

    this.searchDone = true;
  }
}