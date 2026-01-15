import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
// Update the import path if the file exists elsewhere, for example:
import { ExploreContainerComponent } from '../../explore-container/explore-container.component';
// Or create the file at src/app/tabs/explore-container/explore-container.component.ts if it does not exist.

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent],
})
export class Tab3Page {
  constructor() {}
}
