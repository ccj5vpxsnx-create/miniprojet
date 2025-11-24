import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MusicService } from '../../frontoffice/service/music-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  fb = inject(FormBuilder);
  router = inject(Router);
  musicService = inject(MusicService);
  cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['',[Validators.required, Validators.pattern('^[A-Z].{1,}$')]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit() {
    this.musicService.getAdminCredentials().subscribe((info) => {
      if (this.loginForm.value.username === info.username &&this.loginForm.value.password === info.password) {
        this.router.navigate(['/home2']);
      } else {
        alert('Login ou mot de passe incorrect !');
      }
    });
  }

  get loginName() {
    return this.loginForm.get("username")
  }

  get password() {
    return this.loginForm.get("password")
  }
}