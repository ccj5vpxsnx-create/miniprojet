import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Musiquetunisienne } from '../../frontoffice/models/musiquetunisienne';
import { MusicService } from '../../frontoffice/service/music-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listmusic',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listmusic.html',
  styleUrls: ['./listmusic.css'],
})
export class Listmusic implements OnInit {
  musicData: Musiquetunisienne[] = [];
  musicService = inject(MusicService);
  filtertitre: Musiquetunisienne[] = [];
  cdr = inject(ChangeDetectorRef);
  selectedtitre: string = '';
  router = inject(Router);
  ngOnInit(): void {
    this.musicService.getSongs().subscribe((data) =>{
        this.musicData = data;
        this.filtertitre = data;
        this.cdr.detectChanges();
      
    });
  }

  filtrertitre() {
    this.filtertitre = [];
    for (let i = 0; i < this.musicData.length; i++) {
      let music = this.musicData[i];
      let titre = true;
      if (this.selectedtitre) {
        if (music.titre.toLowerCase().includes(this.selectedtitre.toLowerCase())) {
          titre = true;
                  this.filtertitre.push(music);

        } else {
          titre = false;
        }
      }
    }
  }
  deleteMusic(musicId: number) {
    this.musicService.deleteMusic(musicId).subscribe(()=>{
        this.musicData = this.musicData.filter(m => m.id !== musicId);
    });
  }
  onsubmit3() {
    this.router.navigate(['/ajoutermusic']);

  }
  onsubmit6(id: number) {
    this.router.navigate(['/modifiermusic', id]);
  }
}

