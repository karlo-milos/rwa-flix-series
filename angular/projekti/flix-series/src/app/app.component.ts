import { Component } from '@angular/core';
import { SerijaTMDBI } from './servisi/SerijeTMDBI';
import { KorisnikPrijava } from './servisi/KorisnikPrijavaI';
import { FavoritiServis } from './servisi/favoriti.service';
import { SerijeI } from './servisi/SerijeI';
import { PrijavaServis } from './servisi/prijava.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'FlixSeries';
  putanja : String = 'prijava';
  serija!: SerijaTMDBI | null;
  favorit!: SerijeI | null;
  githubKorisnik: boolean = false;
  prijavljen: Boolean = false;
  uloga?: Number | null;
  constructor(private favoritiServis: FavoritiServis, private prijavaServis: PrijavaServis) {}

  async ngOnInit(){
    sessionStorage.setItem('korime', "");
    sessionStorage.setItem('uloga', "");
    sessionStorage.setItem('github', "");
  }

  postaviPutanju(noviLink: String) {
    this.putanja = noviLink;
  }

  prikaziDetaljeSerije(noviLink: String, serija : SerijaTMDBI) {
    this.putanja = noviLink;
    this.serija = serija;
  }

  prikaziDetaljeFavorita(noviLink: String, favorit : SerijeI) {
    this.putanja = noviLink;
    this.favorit = favorit;
  }

  PrijaviKorisnika(odgovorPrijave: KorisnikPrijava) {
    this.prijavljen = true;
    this.putanja = "/";
    this.uloga = odgovorPrijave.Uloga;
    sessionStorage.setItem('korime', odgovorPrijave.Korime!.toString());
    sessionStorage.setItem('uloga', odgovorPrijave.Uloga!.toString());
  }
  
  PrijaviKorisnikaGithub(token: any) {
    this.prijavljen = true;
    this.githubKorisnik = true;
    this.putanja = "/";
    sessionStorage.setItem('github', token.toString());
  }
  
  async odjaviSe() {
    let odgovor = await this.prijavaServis.unistiSesiju();
    this.prijavljen = false;
    this.githubKorisnik = false;
    sessionStorage.setItem('korime', "");
    sessionStorage.setItem('uloga', "");
    sessionStorage.setItem('github', "");
    this.putanja = "prijava";
  }
}
