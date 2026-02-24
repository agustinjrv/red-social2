import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../store/auth.store';
import {
  LoginComponent,
  LoginData,
} from 'src/app/shared/organisms/login/login.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginComponent],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent {
  private router = inject(Router);
  private authStore = inject(AuthStore);
  public isLoading = false;
  public isLoadingGoogle = false;

  login(loginData: LoginData) {
    const email = loginData.email;

    this.isLoading = true;

    this.authStore.login({
      id: crypto.randomUUID(),
      email,
      name: email.split('@')[0],
    });

    this.simulateLogin();
  }

  loginWithGoogle() {
    this.isLoadingGoogle = true;
    this.authStore.login({
      id: crypto.randomUUID(),
      email: 'googleuser@gmail.com',
      name: 'Google User',
    });

    this.simulateLogin();
  }

  simulateLogin() {
    setTimeout(() => {
      this.router.navigate(['/feed']);
    }, 1500);
  }
}
