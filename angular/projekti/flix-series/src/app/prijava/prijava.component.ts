import { Component, EventEmitter, Output } from '@angular/core';
import { KorisnikPrijava } from '../servisi/KorisnikPrijavaI';
import { PrijavaServis } from '../servisi/prijava.service'
import { RecaptchaServis } from '../servisi/recaptcha.service';
declare const grecaptcha: any;

@Component({
  selector: 'app-prijava',
  templateUrl: './prijava.component.html',
  styleUrl: './prijava.component.scss'
})
export class PrijavaComponent {
  korime?: String;
  lozinka?: String;
  @Output() korisnikPrijavljen: EventEmitter<KorisnikPrijava> = new EventEmitter();
  @Output() korisnikPrijavljenGithub: EventEmitter<String> = new EventEmitter();
  greske: String="";
  prikazGreski: Boolean = false;
  potrebanTotp: Boolean = false;
  totpTajniKljuc: String = "";
  uneseniTotpKljuc: String = "";
  dohvaceniKorisnik!: KorisnikPrijava;
  recaptchaKljuc: String = "";
  constructor(private prijavaServis: PrijavaServis, private recaptchaServis: RecaptchaServis) {}

  async ngOnInit(){
    let odgovor = await this.prijavaServis.dohvatiGithubSesiju();
    if(!(odgovor===undefined || odgovor=="" || odgovor==null))
      this.korisnikPrijavljenGithub.emit(odgovor);
    else{
      let ponovniOdgovor = await this.prijavaServis.dohvatiSesiju();
      if(!(ponovniOdgovor.Ukljucena_2FA || ponovniOdgovor.Korime == "" || ponovniOdgovor.Korime===undefined)){
        this.korisnikPrijavljen.emit(ponovniOdgovor);
      }
    }

  }

  async prijava() {
    this.greske = "";
    this.recaptchaKljuc = await this.recaptchaServis.dajRecaptchaKljuc();
    grecaptcha.ready(() => {
      grecaptcha.execute(this.recaptchaKljuc,
       { action: 'submit' }).then(async (token: String) => {
        if (this.korime === undefined || this.lozinka === undefined || this.korime=="" || this.lozinka=="") {
          this.greske = "";
          this.greske = "Niste unijeli sve podatke";
          this.prikazGreski = true;
          return;
        } else {
          if(!this.provjeraRegex()){
            this.greske = "";   
            this.greske = "Ne smijete koristiti specijalne znakove";
            this.prikazGreski = true;
            return;
          }
          let odgovor = await this.prijavaServis.prijava(this.korime, this.lozinka, token);
          if (odgovor.Korime && odgovor.Uloga) {
            this.dohvaceniKorisnik = odgovor;
            if (!odgovor.Ukljucena_2FA)
              this.korisnikPrijavljen.emit(odgovor);
            else{
              this.prijavaTotp();
            }
          } 
          else {
            this.greske = "Dogodila se greška kod prijave";
            this.prikazGreski = true;
          }
        }
      });
    });
  }

  async prijavaTotp(){
    this.potrebanTotp = true;
  }

  async TOTPPrijava() {
    if (this.uneseniTotpKljuc == "" ){
      location.reload();
    }
    let odgovor = await this.prijavaServis.provjeriTotp(this.uneseniTotpKljuc,this.korime!);
    if (odgovor == "/"){
      this.korisnikPrijavljen.emit(this.dohvaceniKorisnik);
    }
    else{
      location.reload();
    }
  }

  async prijavaGithub() {
    let povratniURL = "http://localhost:65300/githubPovratno";
    let kljuc = await this.prijavaServis.dajGithubKlijentKljuc();
    let url = `https://github.com/login/oauth/authorize?client_id=${kljuc}&redirect_uri=${povratniURL}`;
    document.location.href = url;
  }
  

  provjeraRegex(){
    const specijalniZnakoviProvjera = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
    this.greske = "";
    let err : Boolean = false;
    if(this.korime !== undefined && specijalniZnakoviProvjera.test(this.korime.toString())){
      err=true;
      this.greske += 'U korisničkom imenu postoje nedozvoljeni znakovi <br>';
    }
    if(this.lozinka !== undefined && specijalniZnakoviProvjera.test(this.lozinka.toString())){
      err=true;
      this.greske += 'U lozinci postoje nedozvoljeni znakovi <br>';
    }
    if(err){
      this.prikazGreski = true;
      return false;
    }
    else{
      return true;
    }
  }
}




