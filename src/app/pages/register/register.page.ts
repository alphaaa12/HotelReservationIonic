import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
// Update the path below to the correct relative path where auth.service.ts exists
import { AuthService } from '../../services/auth.service';


@Component({ selector: 'app-register',
   templateUrl: 'register.page.html',
   imports: [IonicModule, FormsModule, CommonModule], })
export class RegisterPage {
name = ''; email = ''; password = ''; message = '';


constructor(private auth: AuthService, private router: Router) {}


register() {
const res = this.auth.register(this.name, this.email, this.password);
this.message = res.ok ? 'Compte créé ! Redirection...' : (res.message ?? 'Une erreur est survenue.');
if (res.ok) setTimeout(() => this.router.navigate(['/login']), 700);
}
}