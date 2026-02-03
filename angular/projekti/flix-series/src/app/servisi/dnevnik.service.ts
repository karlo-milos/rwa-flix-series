import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { DnevnikI } from "./dnevnikI";
import { JwtServis } from "./jwt.service";

@Injectable({
    providedIn: 'root',
  })
export class DnevnikServis{
    constructor(private jwtServis: JwtServis) {}
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port;

    async dohvatiZapise(stranica: Number, metoda: String): Promise<any> {
        let zaglavlje = await this.jwtServis.dajTokenZaglavlje();
        let putanja = "/baza/dnevnik?stranica=" + stranica + "&sortiraj=" + metoda
        const odgovor = await fetch
        (this.bazicnaPutanja + this.port.toString() + putanja,{
            headers: zaglavlje,
            method: "GET",
            credentials: 'include',  
        });
        if (odgovor.status == 200) {
        const podaci = await odgovor.json();
        return podaci as DnevnikI;
        }
        else return "Greska"
    }
}