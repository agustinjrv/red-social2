import { CommonModule } from '@angular/common';
import { Component, inject, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from 'express';
import { AuthStore } from 'src/app/store/auth.store';
import { SpinnerComponent } from '../../atoms/spinner/spinner.component';

export interface LoginData {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, SpinnerComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  @Input({ required: true }) isLoading: boolean = false;
  @Input({ required: true }) isLoadingGoogle: boolean = false;

  @Output() loginEvent = new EventEmitter<LoginData>();
  @Output() loginWithGoogleEvent = new EventEmitter<void>();

  public form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  login() {
    if (this.form.invalid) return;
    const email = this.form.value.email;
    const password = this.form.value.password;

    this.loginEvent.emit({
      email: email ?? '',
      password: password ?? '',
    });
  }

  loginWithGoogle() {
    this.loginWithGoogleEvent.emit();
  }
}
