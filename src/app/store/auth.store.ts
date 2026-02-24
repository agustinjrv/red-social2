import {
  Injectable,
  signal,
  computed,
  effect,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { User } from '../interfaces/user';
import { environment } from 'src/enviroment/enviroment';

@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private _user = signal<User | null>(null);

  user = computed(() => this._user());
  isAuthenticated = computed(() => !!this._user());

  constructor() {
    if (this.isBrowser) {
      this.loadFromStorage();

      effect(() => {
        const currentUser = this._user();

        if (currentUser) {
          this.saveToLocalStorage(currentUser);
        } else {
          localStorage.removeItem(environment.AUTH_KEY);
        }
      });
    }
  }

  login(user: User) {
    this._user.set(user);
  }

  private saveToLocalStorage(user: User) {
    localStorage.setItem(environment.AUTH_KEY, JSON.stringify(user));
  }

  logout() {
    this._user.set(null);
    localStorage.removeItem(environment.AUTH_KEY);
    window.location.href = '/login'; //asi me aseguro que se limpien todos los estados en memoria
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(environment.AUTH_KEY);
    if (stored) {
      this._user.set(JSON.parse(stored));
    }
  }
}
