import { Component } from '@angular/core';
import { KorisniciServis } from '../servisi/korisnici.service';
import { KorisnikI } from '../servisi/KorisnikI';

@Component({
  selector: 'app-korisnici',
  templateUrl: './korisnici.component.html',
  styleUrl: './korisnici.component.scss'
})
export class KorisniciComponent {
  korisnici: KorisnikI[] = []; 

  constructor(private korisniciServis: KorisniciServis) {}
  
  async ngOnInit(){
    this.korisnici = await this.korisniciServis.DohvatiKorisnike();
  }

  async izbrisiKorisnika(korisnik: KorisnikI) {
    let odgovor = await this.korisniciServis.IzbrisiKorisnika(korisnik);
    if(odgovor = "korisnici"){
      this.korisnici = await this.korisniciServis.DohvatiKorisnike();
    }
  }
}
