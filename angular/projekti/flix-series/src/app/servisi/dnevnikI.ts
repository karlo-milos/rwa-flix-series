import { Time } from "@angular/common";

export interface DnevnikI{
    datum: Date,
    vrijeme: Time,
    zahtjev: String,
    resurs: String,
    tijelo: String,
    korime: String,
}