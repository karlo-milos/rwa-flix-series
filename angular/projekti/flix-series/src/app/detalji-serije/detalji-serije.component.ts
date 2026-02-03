import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SerijaTMDBI } from '../servisi/SerijeTMDBI';
import { SerijeServis } from '../servisi/serije.service'
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-detalji-serije',
  templateUrl: './detalji-serije.component.html',
  styleUrl: './detalji-serije.component.scss'
})
export class DetaljiSerijeComponent {
  @Input() odabranaSerija?: SerijaTMDBI | null;
  @Output() putanjaOutput: EventEmitter<String> = new EventEmitter<String>();

  imeSerije?: String;
  opisSerije?: String;
  brojSezona?: Number;
  brojEpizoda?: Number;
  popularnost?: Number;
  homepage?: String;
  posterPath?: String;
  korisnikPrijavljen?: String;
  seasons?: Array<Object>
  serijaZaSpremanje? : SerijaTMDBI;
  korisnikPrijavljenGithub?: String | null;
  constructor(private serijeServis: SerijeServis) {}

  async ngOnInit() {
    const korisnikIzSesije = sessionStorage.getItem('korime');
    const korisnikGithub = sessionStorage.getItem('github');
    if (korisnikIzSesije !== null) {
    this.korisnikPrijavljen = korisnikIzSesije;
    } 
    if (korisnikGithub != ""){
      this.korisnikPrijavljenGithub = korisnikGithub;
    }

    if(this.odabranaSerija){
      let serijaTMDB = await this.serijeServis.dohvatiSeriju(this.odabranaSerija.id);
      this.serijaZaSpremanje = serijaTMDB;
      this.imeSerije = serijaTMDB.name;
      this.opisSerije = serijaTMDB.overview;
      this.brojSezona = serijaTMDB.number_of_seasons;
      this.brojEpizoda = serijaTMDB.number_of_episodes;
      this.popularnost = serijaTMDB.popularity;
      this.homepage = serijaTMDB.homepage;
      this.seasons = serijaTMDB.seasons;
      this.posterPath = environment.posteriPutanja + serijaTMDB.poster_path;
    }
  }

  async dodajUBazu() {
    if (this.korisnikPrijavljenGithub && this.posterPath){
      let odgovor = await this.serijeServis.dodajFavoritaLokalno(this.serijaZaSpremanje, this.posterPath);
      this.putanjaOutput.emit(odgovor);
    }
    else{
      let odgovor = await this.serijeServis.dodajFavorita(this.serijaZaSpremanje);
      this.putanjaOutput.emit(odgovor);
    }
  }

}
