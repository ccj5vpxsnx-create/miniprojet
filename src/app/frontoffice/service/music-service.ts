import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commentaire, Musiquetunisienne } from '../models/musiquetunisienne';
import { Admin } from '../models/admin';

@Injectable({
  providedIn: 'root',
})
export class MusicService {
 

  private apiUrl = 'http://localhost:3000/musics';
  private adminUrl = 'http://localhost:3000/admin';

  private readonly http:HttpClient=inject(HttpClient);

  getSongs(): Observable<Musiquetunisienne[]> {
    return this.http.get<Musiquetunisienne[]>(this.apiUrl);
  }

  getSongById(id: number): Observable<Musiquetunisienne> {
    return this.http.get<Musiquetunisienne>(`${this.apiUrl}/${id}`);
  }

  getAdminCredentials(): Observable<Admin> {
    return this.http.get<Admin>(this.adminUrl);
  }

  addcomment(music: Musiquetunisienne): Observable<Musiquetunisienne> {
    return this.http.put<Musiquetunisienne>(`${this.apiUrl}/${music.id}`, music);
  }

  deleteMusic(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  addMusic(music: Musiquetunisienne): Observable<Musiquetunisienne> {
    return this.http.post<Musiquetunisienne>(this.apiUrl, music);
  }
   modifierPassword(admin:Admin): Observable<any> {
    return this.http.put(this.adminUrl, admin);
  }
 modifierMusic(music: Musiquetunisienne): Observable<Musiquetunisienne> {
    return this.http.put<Musiquetunisienne>(`${this.apiUrl}/${music.id}`, music);
  }
}
