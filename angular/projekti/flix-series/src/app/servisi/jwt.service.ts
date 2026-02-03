import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
@Injectable({
    providedIn: 'root',
  })
  export class JwtServis{
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port;
    async dajTokenZaglavlje() : Promise<any>{
        let korisnik = sessionStorage.getItem("korime");
        let githubKorisnik = sessionStorage.getItem("github");
        if (korisnik == ""){
            korisnik = githubKorisnik
        }
        if(korisnik != null){
            let putanja = "/baza/korisnici/" + korisnik + "/prijava";
            let zahtjev = await fetch(this.bazicnaPutanja + this.port.toString() + putanja,{
                method: "GET",
                credentials: 'include',
            });
            if (zahtjev.status == 201) {
                const token = zahtjev.headers.get('Authorization')!.split(' ')[1];
                let zaglavlje = new Headers();
                zaglavlje.set('Authorization', 'Bearer ' + token);
                return zaglavlje as Headers; 
            } 
            else {
                let zaglavlje = new Headers();
                return zaglavlje;
            }
        }
    }
}
