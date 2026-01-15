import { Injectable } from '@angular/core';


@Injectable({ providedIn: 'root' })
export class AuthService {
register(name: string, email: string, password: string) {
const users = JSON.parse(localStorage.getItem('users') || '[]');
if (users.find((u: any) => u.email === email)) return { ok: false, message: 'Email déjà existe' };
users.push({ name, email, password });
localStorage.setItem('users', JSON.stringify(users));
return { ok: true };
}


login(email: string, password: string) {
const users = JSON.parse(localStorage.getItem('users') || '[]');
const found = users.find((u: any) => u.email === email && u.password === password);
if (found) {
localStorage.setItem('session', JSON.stringify(found));
return { ok: true };
}
return { ok: false, message: 'Informations incorrectes' };
}


logout() { localStorage.removeItem('session'); }
currentUser() { return JSON.parse(localStorage.getItem('session') || 'null'); }
}