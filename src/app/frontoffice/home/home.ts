import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MeteoService } from '../service/meteo-service';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']   
})
export class Home implements OnInit {
  meteoDonnees: any[] = [];
  router = inject(Router);
  meteoService = inject(MeteoService);
  cdr = inject(ChangeDetectorRef);
  ngOnInit(): void {
    for (let ville of this.meteoService.villes) {
      this.meteoService.getMeteo(ville.lat, ville.lon).subscribe((data) =>{
          this.meteoDonnees.push({
            nom: ville.nom,
            temperature: data.current_weather.temperature,
          });   
            this.cdr.detectChanges();
      });
    }
  }
}