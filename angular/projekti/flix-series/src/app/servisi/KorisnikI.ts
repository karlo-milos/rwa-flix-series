export interface KorisnikI {
    id: Number | null;
    ime: String;
    prezime: String;
    tipovi_korisnika_id: Number;
    adresa: String;
    korime: String;
    lozinka: String;
    email: String;
    postanski_broj: Number | null;
    rod: String;
    tajni_kljuc: String | null;
    vidljivost_tajnog_kljuca: Boolean;
    ukljucena_2fa: Boolean;
}
