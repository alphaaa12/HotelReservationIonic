import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms'; // pour ngModel si besoin

import { AppComponent } from './app.component';
import { ReservationPage } from './pages/reservation/reservation.page'; // <-- importer ta page
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
@NgModule({
  declarations: [
    AppComponent,
    ReservationPage  // <-- déclarer la page ici
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
