// app.routes.ts (ou routes.ts)
import { Routes } from '@angular/router';
import { MusicSelected } from './frontoffice/musicselected/musicselected';
import { Home } from './frontoffice/home/home';
import { Musiclist } from './frontoffice/musiclist/musiclist';
import { Login } from './backoffice/login/login';
import { Listmusic } from './backoffice/listmusic/listmusic';
import { Home2 } from './backoffice/home2/home2';
import { Menu } from './frontoffice/menu/menu'; 
import { Ajoutermusic } from './backoffice/ajoutermusic/ajoutermusic';
import { Modifiermdp } from './backoffice/modifiermdp/modifiermdp';
import { Modifiermusic } from './backoffice/modifiermusic/modifiermusic';
import { Page } from './frontoffice/page/page';

export const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' }, 
  { path: 'menu', component: Menu }, 
  { path: 'home', title: '', component: Home },
  { path: 'ajoutermusic', component: Ajoutermusic },
  { path: 'modifiermusic/:id', component: Modifiermusic },
 { path: 'modifiermdp', component: Modifiermdp },
   { path: 'page', title: '', component: Page },
  { path: 'login', component: Login },
  { path: 'home2', component: Home2 },        
  { path: 'listmusic', component: Listmusic },        
  { path: 'musiclist', title: 'Liste des Musiques', component: Musiclist },
  { path: 'musicData/:id', title: 'Musique Sélectionnée', component: MusicSelected }
];