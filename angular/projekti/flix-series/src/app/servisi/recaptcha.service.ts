import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";

@Injectable({
    providedIn: 'root',
  })
export class RecaptchaServis{
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port;

    async dajRecaptchaKljuc(): Promise<String> {
        let putanja = "/recaptchaKljuc"
        const odgovor = await fetch
        (this.bazicnaPutanja + this.port.toString() + putanja,{
            method: "GET",
            credentials: 'include',  
        });
        if (odgovor.status == 200) {
        const podatak = await odgovor.text();
        return podatak as String;
        }
        else return "Greska"
    }
}