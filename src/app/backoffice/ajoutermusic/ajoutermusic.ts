import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MusicService } from '../../frontoffice/service/music-service';
import { Musiquetunisienne } from '../../frontoffice/models/musiquetunisienne';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ajoutermusic',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './ajoutermusic.html'
})
export class Ajoutermusic implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly musicService = inject(MusicService);
  private readonly router = inject(Router);

  musicForm!: FormGroup;
  musics: Musiquetunisienne[] = [];

  ngOnInit(): void {
    this.musicForm = this.fb.nonNullable.group({
      id: [''],
      nomartiste: ['', [Validators.required, Validators.minLength(4)]],
      titre: ['', [Validators.required, Validators.minLength(3)]],
      photo: [''],
      genre: [''],
      duree: [0],
      audioURL: [''],
      description: [''],
      dateCreation: [''],
      categorie: ['', [Validators.required, Validators.minLength(4)]],
      ouvert: [''] 
    });

    this.musicService.getSongs().subscribe((data: Musiquetunisienne[]) => {
      this.musics = data;
      this.musicForm.get('id')?.setValue((this.musics.length + 1).toString());
    });
  }

  onSubmit() {
    if (this.musicForm.valid) {
      this.musicService.addMusic(this.musicForm.value).subscribe((data: Musiquetunisienne) => {
        this.musics.push(data);
        this.musicForm.get('id')?.setValue((this.musics.length + 1).toString());
        this.router.navigate(['/listmusic']);
      });
    }
  }

  get nomartiste() {
    return this.musicForm.get('nomartiste');
  }

  get titre() {
    return this.musicForm.get('titre');
  }

  get categorie() {
    return this.musicForm.get('categorie');
  }
}