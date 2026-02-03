import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { KorisnikPrijava } from "./KorisnikPrijavaI";
@Injectable({
    providedIn: 'root',
  })
  export class PrijavaServis{
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port;
    
    async prijava(korime_param: String, password_param: String, tokenParam: String) : Promise<KorisnikPrijava>{
      let tijelo = {
            korime: korime_param,
            lozinka: password_param,
            token: tokenParam,
        };
        let zaglavlje = new Headers();
        zaglavlje.set("Content-Type", "application/json");
        let putanja = '/baza/korisnici/' + korime_param + '/prijava';
        let odgovor = (await fetch(this.bazicnaPutanja + this.port.toString() + putanja,{
          method: "POST",
          body: JSON.stringify(tijelo),
          headers: zaglavlje,
          credentials: 'include',})) as Response;
        let korime = odgovor.headers.get('User-Korime');
        let uloga = odgovor.headers.get('User-Uloga');
        let ukljucena2FA: boolean = odgovor.headers.get('User-2FA') == '1';
        let korisnik : KorisnikPrijava = {
          Korime: korime || null,
          Uloga: uloga ? parseInt(uloga) : null,
          Ukljucena_2FA: ukljucena2FA,
        };
        return korisnik;
    }

    async provjeriTotp(uneseniTotpKljuc: String, korime: String) {
      let zaglavlje = new Headers();
      zaglavlje.set("Content-Type", "application/json");
      let putanja = "/baza/korisnici/totp/provjera";
      let tijelo = {
        uneseniTotpKljuc: uneseniTotpKljuc,
        korime: korime,
      }
      let odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + putanja, {
        headers: zaglavlje,
        method: "POST",
        body: JSON.stringify(tijelo)
      });
      let podatak = await odgovor.text();
      return podatak;
    }

    async dohvatiGithubSesiju(): Promise<String> {
      let odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/github",{
        credentials:"include",
       });
      let token = await odgovor.text();
      return token;
    }

    async dohvatiSesiju(): Promise<KorisnikPrijava> {
      let odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/sesija",{
        credentials:"include",
       });
      let podaci = await odgovor.json();
      let korisnik : KorisnikPrijava = {
        Korime: podaci.korime,
        Uloga: podaci.uloga,
        Ukljucena_2FA: podaci.fa
      };
      return korisnik;
    }
   
    async dajGithubKlijentKljuc():Promise<String>{
      const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/githubKlijentKljuc")
      let podatak = await odgovor.text();
      return podatak;
   }

    async unistiSesiju(): Promise<void>{
      let odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/unistiSesiju",{
        credentials:"include",
      });
      return;
    }
}