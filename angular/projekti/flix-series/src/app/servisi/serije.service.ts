import { Injectable } from "@angular/core";
import { environment } from '../../environments/environment';
import { JwtServis } from "./jwt.service";
import { SerijeI } from "./SerijeI";
import {SerijeTMDBI, SerijaTMDBI} from "./SerijeTMDBI";
import { SezoneI } from "./SezoneI";


@Injectable({
    providedIn: 'root',
  })
export class SerijeServis{
  bazicnaPutanja: String = environment.bazicnaPutanja;
  port: Number = environment.port;
  constructor(private jwtServis: JwtServis) {}

  async dohvatiSerije(kljucnaRijec: String) : Promise<SerijeTMDBI> {
    let serije: SerijeTMDBI = {
      page: 0,
      results: [],
      total_pages: 0,
      total_results: 0,
    };
    let zaglavlje = await this.jwtServis.dajTokenZaglavlje();
    if(zaglavlje.get("Authorization") == null)    
      zaglavlje.set("Github",sessionStorage.getItem("github")?.toString());
    let putanja = '/api/serije?filter=' + kljucnaRijec;
    let odgovor = (await fetch(
        this.bazicnaPutanja + this.port.toString() + putanja,{
        headers: zaglavlje,        
        method: "GET",
        credentials: 'include',
        }
    )) as Response;
    if (odgovor.status == 200) {
      let rezultat = await odgovor.json();
      serije = rezultat as SerijeTMDBI;
    }
    return serije;
  }

  async dohvatiSeriju(id: Number) : Promise<any> {
    let putanja = '/api/serija?id=' + id.toString();
    let zaglavlje = await this.jwtServis.dajTokenZaglavlje();
    if(zaglavlje.get("Authorization") == null)    
      zaglavlje.set("Github",sessionStorage.getItem("github")?.toString());
    let odgovor = (await fetch(
      this.bazicnaPutanja + this.port.toString() + putanja,{
        headers: zaglavlje,        
        method: "GET",
        credentials: 'include',
      })) as Response;
    if (odgovor.status == 200) {
      let rezultat = await odgovor.json();
      rezultat = rezultat as SerijaTMDBI;
      return rezultat;
    }
    else return "Serija nije pronađena"
  }
  
  async dodajFavorita(odabranaSerija: SerijaTMDBI | null | undefined) : Promise<String> {
    if (odabranaSerija == null || odabranaSerija === undefined){
      return "Greška";
    }
    let zaglavlje = await this.jwtServis.dajTokenZaglavlje();
    zaglavlje.set('Content-Type', 'application/json')
    const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/favoriti/",{
      headers: zaglavlje,
      method: "POST",
      body: JSON.stringify(odabranaSerija),
      credentials: 'include',  
    });
    if (odgovor.status == 201) {
      return "/";
    }
    else{
      return "Greška kod dodavanja"
    }
  }

  async dodajFavoritaLokalno(serijaZaSpremanje: SerijaTMDBI | undefined, posterPath: String) : Promise<String> {
    if (serijaZaSpremanje == null || serijaZaSpremanje === undefined){
      return "Greška";
    }
    const serijeLocalStorage = localStorage.getItem("serije");
    const serije = serijeLocalStorage ? JSON.parse(serijeLocalStorage) : [];
    const sezoneTMDB : any [] = serijaZaSpremanje.seasons;
    const sezoneSpremi : SezoneI [] = [];
    for (let i = 0; i < sezoneTMDB.length; i++){
      let sezona : SezoneI = {
        naziv: sezoneTMDB[i].name,
        opis: sezoneTMDB[i].overview,
        broj_sezone: sezoneTMDB[i].season_number,
        slika: sezoneTMDB[i].poster_path,
        broj_epizoda: sezoneTMDB[i].episode_count,
        tmdb_id: sezoneTMDB[i].id,
      }
      sezoneSpremi.push(sezona)
    }
    let novaSerija: SerijeI = {
      id: serije.length,
      naziv: serijaZaSpremanje.name,
      opis:serijaZaSpremanje.overview,
      broj_sezona: serijaZaSpremanje.number_of_seasons,
      ukupan_broj_epizoda: serijaZaSpremanje.number_of_episodes,
      popularnost: serijaZaSpremanje.popularity,
      tmdb_id: serijaZaSpremanje.id,
      homepage: serijaZaSpremanje.homepage,
      slika: posterPath,
      sezone: sezoneSpremi
    }
    serije.push(novaSerija);
    localStorage.setItem("serije", JSON.stringify(serije));
    //localStorage.clear();
    return "/"
  }
  }