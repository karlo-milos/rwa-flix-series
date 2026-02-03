import { Component, EventEmitter, Output } from '@angular/core';
import { FavoritiServis } from '../servisi/favoriti.service'
import { SerijeI} from '../servisi/SerijeI';

@Component({
  selector: 'app-favoriti',
  templateUrl: './favoriti.component.html',
  styleUrl: './favoriti.component.scss'
})
export class FavoritiComponent {
  favoriti: SerijeI[] = []; 
  @Output() favoritOutput: EventEmitter<SerijeI> = new EventEmitter<SerijeI>();

  constructor(private favoritiServis: FavoritiServis) {}
  
  async ngOnInit(){
    const korisnikGithub = sessionStorage.getItem('github');
    if (korisnikGithub != ""){
      console.log("G")
      this.favoriti = await this.favoritiServis.DohvatiFavoriteLokalno();
    }
    else{
      this.favoriti = await this.favoritiServis.DohvatiFavorite();
      console.log(this.favoriti)
    }
  }
  
  emitDetaljeFavorita(favorit: SerijeI) {
    this.favoritOutput.emit(favorit)
    }
}
