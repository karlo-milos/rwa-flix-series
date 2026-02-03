import { Component, EventEmitter, Output } from '@angular/core';
import { KorisniciServis } from '../servisi/korisnici.service';
import { KorisnikI } from '../servisi/KorisnikI';
import { RecaptchaServis } from '../servisi/recaptcha.service';

declare const grecaptcha: any;

@Component({
  selector: 'app-registracija',
  templateUrl: './registracija.component.html',
  styleUrl: './registracija.component.scss'
})
export class RegistracijaComponent {
  @Output() putanjaOutput: EventEmitter<String> = new EventEmitter<String>();
  ime: String | undefined;
  prezime: String | undefined;
  tipKorisnika!: Number;
  korime: String | undefined;
  email: String | undefined;
  lozinka: String | undefined;
  postal?: String;
  rod!: String;
  adresa: String | undefined;
  greske: String="";
  prikazGreski: Boolean = false;
  recaptchaKljuc: String = "";

  constructor(private korisniciServis: KorisniciServis, private recaptchaServis: RecaptchaServis) {}

  ngOnInit(){
    this.rod = "M";
    this.tipKorisnika = 2;
  }

  async dodajKorisnika() {
    if(await this.provjeraUnosa()){
      let korisnik: KorisnikI = {
        id: null,
        ime: this.ime ? this.ime : '',
        prezime: this.prezime ? this.prezime : '',
        tipovi_korisnika_id: this.tipKorisnika,
        korime: this.korime!,
        lozinka: this.lozinka!,
        email: this.email!,
        adresa: this.adresa ? this.adresa : '',
        postanski_broj: Number(this.postal) ? Number(this.postal) : null,
        rod: this.rod!,
        tajni_kljuc:null,
        vidljivost_tajnog_kljuca: true,
        ukljucena_2fa: false,
      }
      this.recaptchaKljuc = await this.recaptchaServis.dajRecaptchaKljuc();
      grecaptcha.ready(() => {
        grecaptcha.execute(this.recaptchaKljuc,
         { action: 'registracija' }).then(async (token: String) => {
          let odgovor = await this.korisniciServis.dodajKorisnika(korisnik,token);
          if(odgovor != "/"){
            this.greske = "NEUSPJEŠNO DODAVANJE";
            this.prikazGreski = true;
          }
          else{
            this.putanjaOutput.emit(odgovor)
          }
         })
      })
    }
  }
  
  async provjeraUnosa() : Promise<Boolean> {
    this.greske = '';
    const specijalniZnakoviProvjera = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
    const emailProvjera = /^[a-zA-Z0-9@._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    const adresaProvjera = /^[a-zA-Z0-9., ]*$/;
    const postalProvjera = /^\d+$/;
    const brojeviProvjera = /\d/; 

    if(this.korime == undefined){
      this.greske += 'Korisničko ime nije upisano <br>';
    } else if(this.korime !== undefined && specijalniZnakoviProvjera.test(this.korime.toString())){
      this.greske += 'U korisničkom imenu postoje nedozvoljeni znakovi <br>';
    }
    if(this.lozinka == undefined){
      this.greske += 'Lozinka nije upisana <br>';
    } else if(this.lozinka !== undefined && specijalniZnakoviProvjera.test(this.lozinka.toString())){
      this.greske += 'U lozinci postoje nedozvoljeni znakovi <br>';
    }
    if(this.email == undefined){
      this.greske += 'E-mail nije upisan <br>';
    } else if(this.email !== undefined && !emailProvjera.test(this.email.toString())){
      this.greske += 'E-mail je neispravan <br>';
    }
    if (this.ime !== undefined && (specijalniZnakoviProvjera.test(this.ime.toString()) || brojeviProvjera.test(this.ime.toString()))) {
      this.greske += 'U imenu postoje nedozvoljeni znakovi ili brojevi <br>';
    }
    if (this.prezime !== undefined && (specijalniZnakoviProvjera.test(this.prezime.toString()) || brojeviProvjera.test(this.prezime.toString()))) {
      this.greske += 'U prezimenu postoje nedozvoljeni znakovi ili brojevi <br>';
    }
    if(this.adresa !== undefined && !adresaProvjera.test(this.adresa.toString())){
      this.greske += 'U adresi postoje nedozvoljeni znakovi <br>';
    }
    if(this.postal !== undefined && !postalProvjera.test(this.postal.toString())){
      this.greske += 'U poštanskom broju postoje nedozvoljeni znakovi <br>';
    }
    if(this.greske != ""){
      this.prikazGreski = true;
      return false;
    }
    else{
      return true;
    }

  }// funkcija
}

