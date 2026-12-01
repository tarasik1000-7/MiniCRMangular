import { Injectable } from '@angular/core';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { firebaseApp } from '../firebase.config';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = getAuth(firebaseApp);
  async register(email: string, password: string) {
    await setPersistence(this.auth, browserLocalPersistence);
    return createUserWithEmailAndPassword(this.auth, email, password);
  }
  async login(email: string, password: string) {
    await setPersistence(this.auth, browserLocalPersistence);
    return signInWithEmailAndPassword(this.auth, email, password);
  }
  logout() { return signOut(this.auth); }
  async isAuthenticated() {
    await this.auth.authStateReady();
    return this.auth.currentUser !== null;
  }
  get currentUser() { return this.auth.currentUser; }
}
