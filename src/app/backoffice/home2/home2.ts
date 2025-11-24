import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MusicService } from '../../frontoffice/service/music-service';

@Component({
  selector: 'app-home2',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home2.html',
  styleUrl: './home2.css',
})
export class Home2 implements OnInit {
  musicService = inject(MusicService);
  cdr = inject(ChangeDetectorRef);
  
  totalMusics = 0;
  moyenne = 0;
  totalCategories = 0;
  totalGenres = 0;

  ngOnInit(): void {
    this.Statistique();
  }

 Statistique(): void {
  this.musicService.getSongs().subscribe((musics) => {

    this.totalMusics = musics.length;
    let totalDuration = 0;
    let totalCategories = 0;
    let totalGenres = 0;
    for (let i = 0; i < musics.length; i++) {
      if (musics[i].duree) {
        totalDuration += musics[i].duree;
      }
      if (musics[i].categorie) {
        totalCategories += 1; 
      }
      if (musics[i].genre) {
        totalGenres += 1; 
      }
    }
    this.moyenne = totalDuration / this.totalMusics;
    this.totalCategories = totalCategories;
    this.totalGenres = totalGenres;
    this.cdr.detectChanges();
  });
}


}