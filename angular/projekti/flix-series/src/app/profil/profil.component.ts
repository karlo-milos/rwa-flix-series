import { Component, EventEmitter, Output } from '@angular/core';
import { KorisniciServis } from '../servisi/korisnici.service';
import { KorisnikI } from '../servisi/KorisnikI';
import { RecaptchaServis } from '../servisi/recaptcha.service';

declare const grecaptcha: any;

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.scss'
})
export class ProfilComponent {
  @Output() putanjaOutput: EventEmitter<String> = new EventEmitter<String>();
  greske: String = "";
  prikazGreski: Boolean = false;
  lozinka!: String;
  korisnik!: KorisnikI;
  chbDvofaktorskaAutentifikacija: Boolean = false;
  tajniKodText!: String;
  urlQR?: String;
  textTajniKljuc: Boolean = false;
  recaptchaKljuc: String = "";
  constructor(private korisniciServis: KorisniciServis, private recaptchaServis: RecaptchaServis){}

  async ngOnInit(){
    let korime : String = sessionStorage.getItem('korime')!;
    this.korisnik = await this.korisniciServis.dohvatiKorisnika(korime);
    this.chbDvofaktorskaAutentifikacija = this.korisnik.ukljucena_2fa;
    this.tajniKodText = "Ovo je Vaš tajni kod: <br>";
  }
  
  async azuriraj() {
    if(!(await this.provjeraUnosa())){
      return;
    }
    else{
      this.korisnik.lozinka = this.lozinka;
      if (this.korisnik.postanski_broj?.toString() == "" || this.korisnik.postanski_broj === undefined)
        this.korisnik.postanski_broj = null
      this.korisnik.ukljucena_2fa = this.chbDvofaktorskaAutentifikacija;
      this.recaptchaKljuc = await this.recaptchaServis.dajRecaptchaKljuc();
      grecaptcha.ready(() => {
        grecaptcha.execute(this.recaptchaKljuc,
          { action: 'update' }).then(async (token: String) => {
            if (this.chbDvofaktorskaAutentifikacija) {
                let odgovor = await this.korisniciServis.azurirajKorisnika(this.korisnik, token)
                if (odgovor != "/"){
                  this.greske = "Neuspješno ažuriranje";
                  this.prikazGreski = true;
                }
                else this.putanjaOutput.emit(odgovor); 
            }
            else{
              let odgovor = await this.korisniciServis.azurirajKorisnika(this.korisnik, token)
              if (odgovor != "/"){
                this.greske = "Neuspješno ažuriranje";
                this.prikazGreski = true;
              }
              else this.putanjaOutput.emit(odgovor); 
            }      
      })})
    }
  }

  odustani() {
    this.putanjaOutput.emit("/");
  }

  dodajKod() {
    this.korisnik.vidljivost_tajnog_kljuca = false;
  }
  
  async pritisniAutentifikaciju() {
    this.chbDvofaktorskaAutentifikacija = !this.chbDvofaktorskaAutentifikacija;
    if(this.korisnik.vidljivost_tajnog_kljuca){
    let podaci = await this.korisniciServis.dvofaktorskaAutentifikacija(this.korisnik.korime);
    this.urlQR = podaci[0]
    this.tajniKodText = podaci[1]
    }
  }

  promjenaIzgledaTajnogKljuca() {
    this.textTajniKljuc = !this.textTajniKljuc;
  }

  async provjeraUnosa() : Promise<Boolean> {
    this.greske = '';
    const specijalniZnakoviProvjera = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
    const adresaProvjera = /^[a-zA-Z0-9., ]+$/;
    const postalProvjera = /^[0-9]+$/;
    const brojeviProvjera = /\d/; 
    let err = false;
    if(this.lozinka === undefined || this.lozinka == null || this.lozinka==""){
      this.greske += 'Lozinka nije upisana <br>';
      err=true;
    } else if(this.lozinka !== undefined && specijalniZnakoviProvjera.test(this.lozinka.toString())){
      this.greske += 'U lozinci postoje nedozvoljeni znakovi <br>';
      err=true;
    }
    if(this.korisnik.ime !== undefined && specijalniZnakoviProvjera.test(this.korisnik.ime.toString()) || brojeviProvjera.test(this.korisnik.ime.toString())){
      this.greske += 'U imenu postoje nedozvoljeni znakovi <br>';
      err=true;
    }
    if(this.korisnik.prezime !== undefined && specijalniZnakoviProvjera.test(this.korisnik.prezime.toString()) || brojeviProvjera.test(this.korisnik.prezime.toString())){
      this.greske += 'U prezimenu postoje nedozvoljeni znakovi <br>';
      err=true;
    }
    if(this.korisnik.adresa != "" && !adresaProvjera.test(this.korisnik.adresa.toString())){
      this.greske += 'U adresi postoje nedozvoljeni znakovi <br>';
      err=true;
    }
    if (
      this.korisnik.postanski_broj !== null && this.korisnik.postanski_broj.toString() !== "" &&
      !postalProvjera.test(this.korisnik.postanski_broj?.toString())
    ) {
      this.greske += 'U poštanskom broju postoje nedozvoljeni znakovi <br>';
      err = true;
    }
    if(err){
      this.prikazGreski = true;
      return false;
    }
    else{
      return true;
    }

  }// funkcija
}
