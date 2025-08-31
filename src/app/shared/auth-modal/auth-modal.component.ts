import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth-modal',
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.scss']
})
export class AuthModalComponent {
  @Input() isVisible = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() authSuccess = new EventEmitter<void>();

  isLoginMode = true;
  loginForm: FormGroup;
  registerForm: FormGroup;
  loading = false;
  submitted = false;
  error = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthenticationService
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.registerForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  get loginControls() { return this.loginForm.controls; }
  get registerControls() { return this.registerForm.controls; }

  switchMode() {
    this.isLoginMode = !this.isLoginMode;
    this.error = '';
    this.submitted = false;
    this.loading = false;
  }

  onSubmit() {
    this.submitted = true;
    this.error = '';

    const currentForm = this.isLoginMode ? this.loginForm : this.registerForm;
    
    if (currentForm.invalid) {
      return;
    }

    this.loading = true;

    if (this.isLoginMode) {
      this.authService.login(
        this.loginControls['email'].value,
        this.loginControls['password'].value
      ).subscribe({
        next: (response) => {
          console.log("response" ,response);
          if(response.data.enabled === false){
            this.error = 'Your account has been banned. Please contact support.';
            this.loading = false;
          }
          else{
            this.authSuccess.emit();
            this.close();
          }
        },
        error: (error) => {
          this.error = error.error?.message || 'Login failed. Please try again.';
          this.loading = false;
        }
      });
    } else {
      this.authService.register(
        this.registerControls['email'].value,
        this.registerControls['firstName'].value,
        this.registerControls['lastName'].value,
        this.registerControls['password'].value,
        ['ROLE_CLIENT']
      ).subscribe({
        next: (response) => {
          this.authSuccess.emit();
          this.close();
        },
        error: (error) => {
          this.error = error.error?.message || 'Registration failed. Please try again.';
          this.loading = false;
        }
      });
    }
  }

  close() {
    this.isVisible = false;
    this.closeModal.emit();
    this.error = '';
    this.submitted = false;
    this.loading = false;
  }

  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}