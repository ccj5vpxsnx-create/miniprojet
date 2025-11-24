import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MusicService } from '../service/music-service';
import { Commentaire } from '../models/commentaire';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormArray } from '@angular/forms';
import { Musiquetunisienne } from '../models/musiquetunisienne';
import { MajusculePipe } from '../../pipes/majuscule.pipe';

@Component({
  selector: 'app-musicselected',
  standalone: true,
  templateUrl: './musicselected.html',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MajusculePipe],
})
export class MusicSelected implements OnInit {
  id: number = 0;
  nomartiste = '';
  titre = '';
  duree = 0;
  audioURL = '';
  description = '';
  dateCreation = '';
  categorie = '';
  genre = '';
  ouvert = false;
  photo = '/images/placeholder-music.png';
  comments: Commentaire[] = [];

  private fb = inject(FormBuilder);
  commentsArray = this.fb.array<FormGroup>([]);

  private activatedRoute = inject(ActivatedRoute);
  private musicService = inject(MusicService);
  cdr = inject(ChangeDetectorRef);

  commentForm = this.fb.group({
    nom: ['', [Validators.required, Validators.pattern('^[A-Z].{1,}$')]],
    message: ['', [Validators.required, Validators.minLength(5)]],
    date: ['', Validators.required]
  });

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.params['id'];
    this.id = Number(idParam);

    this.musicService.getSongById(this.id).subscribe((music: Musiquetunisienne) => {
      if (music) {
        this.nomartiste = music.nomartiste;
        this.titre = music.titre;
        this.duree = music.duree;
        this.audioURL = music.audioURL;
        this.description = music.description;
        this.dateCreation = music.dateCreation;
        this.categorie = music.categorie;
        this.genre = music.genre;
        this.ouvert = music.ouvert;
        this.photo = music.photo || '/images/placeholder-music.png';
        this.comments = music.comments || [];

        this.comments.forEach(c => this.FormArray(c));
        this.cdr.detectChanges();
      }
    });
  }
  private FormArray(comment: Commentaire) {
    this.commentsArray.push(this.fb.group({
      nom: [comment.nom],
      message: [comment.message],
      date: [comment.date]
    }));
  }

  onaddcomment() {
    if (this.commentForm.valid) {
      const newComment: Commentaire = {
        nom: this.commentForm.value.nom || '',
        message: this.commentForm.value.message || '',
        date: this.commentForm.value.date || ''
      };

      this.comments.push(newComment);
      this.commentsArray.push(this.fb.group(newComment));

      this.musicService.getSongById(this.id).subscribe(m => {
        m.comments = this.comments;
        this.musicService.addcomment(m).subscribe();
      });

      this.commentForm.reset();
    }
  }

  get commentNom() {
     return this.commentForm.get('nom'); }
  get commentMessage() {
     return this.commentForm.get('message'); }
}