import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { JwtServis } from "./jwt.service";
import { KorisnikI } from "./KorisnikI";

@Injectable({
    providedIn: 'root',
  })
export class KorisniciServis{
  
    constructor(private jwtServis: JwtServis) {}
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port
    async DohvatiKorisnike() : Promise<any>{
        let zaglavlje = await this.jwtServis.dajTokenZaglavlje();
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici",{
            headers: zaglavlje,
            method: "GET",
            credentials: 'include',  
        });
        if (odgovor.status == 200) {
        const podaci = await odgovor.json();
        return podaci as KorisnikI;
        }
    }
    
    async dodajKorisnika(korisnikParam : KorisnikI, tokenParam: String) : Promise<String> {
        let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
        zaglavlje.set('Content-Type', 'application/json');
        let tijelo = {
            korisnik: korisnikParam,
            token: tokenParam,
        }
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici",{
            headers: zaglavlje,
            method: "POST",
            credentials: 'include',
            body: JSON.stringify(tijelo)
        });
        if (odgovor.status == 201) {
            return "/";
        }
        else return "Neuspjela registracija";
    }

    async IzbrisiKorisnika(korisnik: KorisnikI) : Promise<String> {
        let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
        zaglavlje.set('Content-Type', 'application/json');
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici/" + korisnik.korime,{
            headers: zaglavlje,
            method: "DELETE",
            credentials: 'include',
        });
        if (odgovor.status == 201) {
            return "korisnici";
        }
        else return "Neuspjela registracija";
    }

    async dohvatiKorisnika(korime: String) : Promise<any> {
        let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
        zaglavlje.set('Content-Type', 'application/json');
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici/" + korime,{
            headers: zaglavlje,
            method: "GET",
            credentials: 'include',
        });
        if (odgovor.status == 200) {
            const podaci = await odgovor.json();
            return podaci as KorisnikI;
        }
        else return "Neuspjela registracija";
     }
    
     async azurirajKorisnika(korisnikParam: KorisnikI, token: String) : Promise<String> {
        let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
        zaglavlje.set('Content-Type', 'application/json');
        let tijelo = {
            korisnik: korisnikParam,
            token: token,
        }
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici/" + korisnikParam.korime,{
            headers: zaglavlje,
            method: "PUT",
            credentials: 'include',
            body: JSON.stringify(tijelo)
        });
        if (odgovor.status == 201) {
            return "/";
        }
        else return "Neuspjela registracija";
    }

    async dvofaktorskaAutentifikacija(korime: String) : Promise<any> {
        let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
        zaglavlje.set('Content-Type', 'application/json');
        let tijelo = {
            korime: korime,
        }
        const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/korisnici/2fa",{
            headers: zaglavlje,
            method: "PUT",
            credentials: 'include',
            body: JSON.stringify(tijelo)
        });
        if (odgovor.status == 201) {
            const podaci = await odgovor.json();
            return podaci;
        }
        else return "Nešto nije u redu";
    }
}
