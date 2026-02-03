import { SezoneI } from "./SezoneI";

export interface SerijeI {
    id: Number,
    tmdb_id: Number,
    naziv: String;
    opis: String;
    broj_sezona: Number;
    ukupan_broj_epizoda: Number;
    popularnost: Number;
    homepage: String;
    slika: String;
    sezone : SezoneI[]
  }
  