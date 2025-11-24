import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MusicService } from '../service/music-service';
import { Musiquetunisienne } from '../models/musiquetunisienne';

@Component({
  selector: 'app-musiclist',
  templateUrl: './musiclist.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink]
})
export class Musiclist implements OnInit {
  musicData: Musiquetunisienne[] = [];   
  filteredMusic: Musiquetunisienne[] = []; 
  musicService = inject(MusicService);
  cdr = inject(ChangeDetectorRef);

  selectedDuree: string = '';      
  selectedCategorie: string = '';  

  ngOnInit() {
    this.musicService.getSongs().subscribe((data) => {
      this.musicData = data;
      this.filteredMusic = data;
      this.cdr.detectChanges();
    });
  }

  Filtrer() {
   this.filteredMusic = [];
  for (let i = 0; i < this.musicData.length; i++) {
    let music = this.musicData[i];
    let dureevrai = true;
    if (this.selectedDuree) {
      if (music.duree === Number(this.selectedDuree)) {
        dureevrai = true;
      } else {
        dureevrai = false;
      }
    }
    let categorievrai = true;
    if (this.selectedCategorie) {
      if (music.categorie.toLowerCase() === this.selectedCategorie.toLowerCase()) {
        categorievrai = true;
      } else {
        categorievrai = false;
      }
    }
    if (dureevrai && categorievrai) {
      this.filteredMusic.push(music);
    }
  }
}
}
