import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { OffresComponent } from './offres/offres.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegistreComponent } from './registre/registre.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SuccessComponent } from './success/success.component';
import { PostulationComponent } from './postulation/postulation.component';
import { MesPostulationComponent } from './mes-postulation/mes-postulation.component';
import { AuthService } from './Service/Auth.Service';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    OffresComponent,
    AboutComponent,
    ContactComponent,
    LoginComponent,
    RegistreComponent,
    NotFoundComponent,
    HeaderComponent,
    FooterComponent,
    SuccessComponent,
    PostulationComponent,
    MesPostulationComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [AuthService],
  bootstrap: [AppComponent],
})
export class AppModule {}
