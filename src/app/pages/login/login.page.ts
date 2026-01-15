import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({ 
  selector: 'app-login',
  standalone: true,
   templateUrl: 'login.page.html' ,
   styleUrls: ['login.page.scss'],
 imports: [
  IonicModule,
   FormsModule,
    CommonModule,
  RouterLink,
],  })
export class LoginPage {
email = ''; password = ''; error = '';


constructor(private auth: AuthService, private router: Router) {}


login() {
  const res = this.auth.login(this.email, this.password);

  if (res.ok) {
    // avant: this.router.navigateByUrl('/tabs/tab1');
    this.router.navigateByUrl('/home');   // <--- hedhi elli t7eb 3liha
  } else {
    this.error = res.message ?? '';
  }
}
}