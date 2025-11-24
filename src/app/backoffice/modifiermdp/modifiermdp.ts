import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MusicService } from '../../frontoffice/service/music-service';

@Component({
  selector: 'app-modifiermdp',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modifiermdp.html',
  styleUrl: './modifiermdp.css',
})
export class Modifiermdp implements OnInit {
  passwordForm!: FormGroup;
  fb = inject(FormBuilder);
  musicService = inject(MusicService);

  ngOnInit(): void {
    this.passwordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  changerMdp() {
    if (this.passwordForm.valid) {
      this.musicService.getAdminCredentials().subscribe(admin => {
        const updatedAdmin = {
          username: admin.username,
          password: this.passwordForm.value.newPassword
        };
        this.musicService.modifierPassword(updatedAdmin).subscribe(() => {
          alert("Mot de passe modifié avec succès !");
        });
      });
    }
    
  }

  get newPassword() {
    return this.passwordForm.get('newPassword');
  }
}