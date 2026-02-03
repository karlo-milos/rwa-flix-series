import { Component, Input } from '@angular/core';
import { environment } from '../../environments/environment';
import { FavoritiServis } from '../servisi/favoriti.service';
import { SerijeI } from '../servisi/SerijeI';

@Component({
  selector: 'app-favorit',
  templateUrl: './favorit.component.html',
  styleUrl: './favorit.component.scss'
})
export class FavoritComponent {
  @Input() odabraniFavorit? : SerijeI | null;
 
  constructor(private favoritiServis: FavoritiServis) {}

  async ngOnInit() { 
    if(this.odabraniFavorit){
      let favorit = await this.favoritiServis.dohvatiFavorita(this.odabraniFavorit.tmdb_id);
      this.odabraniFavorit.slika = environment.posteriPutanja + favorit[0].slika;
      this.odabraniFavorit.naziv = favorit[0].naziv;
      this.odabraniFavorit.opis = favorit[0].opis;
      this.odabraniFavorit.broj_sezona = favorit[0].broj_sezona;
      this.odabraniFavorit.ukupan_broj_epizoda = favorit[0].ukupan_broj_epizoda;
      this.odabraniFavorit.popularnost = favorit[0].popularnost;
      this.odabraniFavorit.homepage = favorit[0].homepage;
      this.odabraniFavorit.sezone = favorit[1];
    }
  }
}
