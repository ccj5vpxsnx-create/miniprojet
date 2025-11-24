// modifiermusic.ts
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Musiquetunisienne } from '../../frontoffice/models/musiquetunisienne';
import { MusicService } from '../../frontoffice/service/music-service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-modifiermusic',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './modifiermusic.html',
  styleUrls: ['./modifiermusic.css'],
})
export class Modifiermusic implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly musicService = inject(MusicService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  musicForm!: any;

  ngOnInit(): void {
    this.musicForm = this.fb.nonNullable.group({
      id: [''], 
      nomartiste: ['', Validators.required],
      titre: ['', Validators.required],
      photo: [''],
      genre: [''],
      duree: [0],
      audioURL: [''],
      description: [''],
      dateCreation: [''],
      categorie: ['']
    });

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.musicService.getSongById(id).subscribe((music: Musiquetunisienne) => {
        this.musicForm.patchValue(music);
      });
    }
  }

  modifierMusic() {
   const music: Musiquetunisienne = this.musicForm.value;
   this.musicService.modifierMusic(music).subscribe(() => {
     this.router.navigate(['/liste-music']); 
   });
 }
}
