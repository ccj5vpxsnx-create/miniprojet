import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Ville {
  nom: string;
  lat: number;
  lon: number;
}

@Injectable({
  providedIn: 'root'
})
export class MeteoService {
  http = inject(HttpClient);

  villes: Ville[] = [
    { nom: 'Tunis', lat: 36.8065, lon: 10.1815 },
    { nom: 'Sfax', lat: 34.7406, lon: 10.7603 },
    { nom: 'Sousse', lat: 35.8256, lon: 10.6369 },
    { nom: 'Kairouan', lat: 35.6781, lon: 10.0963 },
    { nom: 'Bizerte', lat: 37.2746, lon: 9.8739 },
    { nom: 'Gabès', lat: 33.8815, lon: 10.0982 },
    { nom: 'Ariana', lat: 36.8625, lon: 10.1956 },
    { nom: 'Gafsa', lat: 34.425, lon: 8.7842 },
    { nom: 'Monastir', lat: 35.7774, lon: 10.8263 },
    { nom: 'Nabeul', lat: 36.4561, lon: 10.7356 },
    { nom: 'Kasserine', lat: 35.1674, lon: 8.8366 },
    { nom: 'Médenine', lat: 33.3549, lon: 10.5055 }
  ];
  getMeteo(lat: number, lon: number): Observable<any> {
    return this.http.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Africa/Tunis`
    );
  }
}