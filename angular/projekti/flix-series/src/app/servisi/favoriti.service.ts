import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { JwtServis } from "./jwt.service";
import { SerijeI } from "./SerijeI";
@Injectable({
    providedIn: 'root',
  })
  export class FavoritiServis{
    bazicnaPutanja: String = environment.bazicnaPutanja;
    port: Number = environment.port;
    constructor(private jwtServis: JwtServis) {}

    async DohvatiFavorite() : Promise<any>{
      let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
      const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/favoriti",{
        headers: zaglavlje,
        method: "GET",
        credentials: 'include',  
      });
      if (odgovor.status == 200) {
      const podaci = await odgovor.json();
      return podaci as SerijeI;
    }
  }
  
  async dohvatiFavorita(id: Number) : Promise<any> {
    let zaglavlje : Headers = await this.jwtServis.dajTokenZaglavlje();
    const odgovor = await fetch(this.bazicnaPutanja + this.port.toString() + "/baza/favoriti/" + id,{
      headers: zaglavlje,
      method: "GET",
      credentials: 'include',  
    });
    if (odgovor.status == 200) {
      const favorit = await odgovor.json();
      return favorit as SerijeI;
    }
  }

  async DohvatiFavoriteLokalno(): Promise<any> {
    let odgovor : any = localStorage.getItem("serije");
    let favoriti = JSON.parse(odgovor); 
    console.log(favoriti)
    return favoriti;
  }
}
