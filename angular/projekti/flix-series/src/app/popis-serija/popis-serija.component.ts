import { Component, EventEmitter, Output } from '@angular/core';
import { SerijeServis } from '../servisi/serije.service'
import { SerijeTMDBI, SerijaTMDBI } from '../servisi/SerijeTMDBI';
@Component({
  selector: 'app-popis-serija',
  templateUrl: './popis-serija.component.html',
  styleUrl: './popis-serija.component.scss'
})
export class PopisSerijaComponent {
  filter: String | undefined;
  serije: SerijaTMDBI[] = []; 
  @Output() serijaOutput: EventEmitter<SerijaTMDBI> = new EventEmitter<SerijaTMDBI>();
    
  constructor(private serijeServis: SerijeServis) {}
  
  async pretrazi() {

    if (this.filter && this.filter.length >= 3) {
      try {
        let serijeTMDB : SerijeTMDBI;
        serijeTMDB = await this.serijeServis.dohvatiSerije(this.filter);
        this.serije = serijeTMDB.results;
      } catch (error) {
        console.error('Greška prilikom dohvatanja serija:', error);
      }
    } 
    else {
      this.serije = [];
    }
  }

  emitDetaljeSerije(serija: SerijaTMDBI): void {
    this.serijaOutput.emit(serija);
  }
}
