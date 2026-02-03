import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { enableProdMode } from '@angular/core';
import { environment } from './environments/environment';

if(environment.production){
  enableProdMode();
}

document.addEventListener("DOMContentLoaded", async function (){
  let odgovor = await fetch(environment.bazicnaPutanja + environment.port + "/recaptchaKljuc");
  let podatak = await odgovor.text()
  environment.recaptchaKljuc = podatak;
  const skripta = document.createElement("script")
  skripta.src = "https://www.google.com/recaptcha/api.js?render=" + environment.recaptchaKljuc
  document.head.appendChild(skripta)
}   
)

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
