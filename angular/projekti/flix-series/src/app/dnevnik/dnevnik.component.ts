import { Component, EventEmitter, Output } from '@angular/core';
import { DnevnikServis } from '../servisi/dnevnik.service';
import { DnevnikI } from '../servisi/dnevnikI';

@Component({
  selector: 'app-dnevnik',
  templateUrl: './dnevnik.component.html',
  styleUrl: './dnevnik.component.scss'
})
export class DnevnikComponent {
  zapisi: DnevnikI[] = []; 
  cbStatus: Boolean = false;
  stranica : number = 1;
  metoda! : String;
  ukupno?: number;
  @Output() favoritOutput: EventEmitter<String> = new EventEmitter<String>(); //ako je sesija gotova za provjeru jwta

  constructor(private dnevnikServis: DnevnikServis){}

  async ngOnInit(){
    this.metoda = "d";
    let odgovor = await this.dnevnikServis.dohvatiZapise(this.stranica,this.metoda);
    this.zapisi = odgovor[0];
    this.ukupno = odgovor[2];
  }

  async promjenaStanjaCheckboxa() {
    this.cbStatus = !this.cbStatus;
    this.metoda = this.cbStatus ? 'm' : 'd';
    let odgovor = await this.dnevnikServis.dohvatiZapise(this.stranica,this.metoda);
    this.zapisi = odgovor[0];
    this.stranica = Number(odgovor[1]);
    this.ukupno = odgovor[2];  
  }
  
  async promijeniStranicu(str: number) {
    let odgovor = await this.dnevnikServis.dohvatiZapise(str,this.metoda);
    this.zapisi = odgovor[0];
    this.stranica = Number(odgovor[1]);
    this.ukupno = odgovor[2];  
  }
}
