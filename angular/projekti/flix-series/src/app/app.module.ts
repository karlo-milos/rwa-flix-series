import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PodnozjeComponent } from './podnozje/podnozje.component';
import { PopisSerijaComponent } from './popis-serija/popis-serija.component';
import { FormsModule } from '@angular/forms';
import { DetaljiSerijeComponent } from './detalji-serije/detalji-serije.component';
import { PrijavaComponent } from './prijava/prijava.component';
import { FavoritiComponent } from './favoriti/favoriti.component';
import { FavoritComponent } from './favorit/favorit.component';
import { KorisniciComponent } from './korisnici/korisnici.component';
import { RegistracijaComponent } from './registracija/registracija.component';
import { ProfilComponent } from './profil/profil.component';
import { DnevnikComponent } from './dnevnik/dnevnik.component';
import { DokumentacijaComponent } from './dokumentacija/dokumentacija.component';

@NgModule({
  declarations: [
    AppComponent,
    PodnozjeComponent,
    PopisSerijaComponent,
    DetaljiSerijeComponent,
    PrijavaComponent,
    FavoritiComponent,
    FavoritComponent,
    KorisniciComponent,
    RegistracijaComponent,
    ProfilComponent,
    DnevnikComponent,
    DokumentacijaComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
