import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { HomePageComponent } from './home-page/home-page.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ListOffresComponent } from './list-offres/list-offres.component';
import { ListCandidatsComponent } from './list-candidats/list-candidats.component';
import { ListContactComponent } from './list-contact/list-contact.component';
import { HeaderComponent } from './header/header.component';
import { MenuComponent } from './menu/menu.component';
import { FooterComponent } from './footer/footer.component';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { AjouterOffreComponent } from './ajouter-offre/ajouter-offre.component';
import { ModifierOffreComponent } from './modifier-offre/modifier-offre.component';
import { AuthGuard } from './service/Auth.service';

@NgModule({
  declarations: [
    AppComponent,
    AjouterAdminComponent,
    ListeAdminComponent,
    LoginComponent,
    HomePageComponent,
    NotFoundComponent,
    ListOffresComponent,
    ListCandidatsComponent,
    ListContactComponent,
    HeaderComponent,
    MenuComponent,
    FooterComponent,
    ModifierAdminComponent,
    AjouterOffreComponent,
    ModifierOffreComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
    
  ],
  providers: [AuthGuard],
  bootstrap: [AppComponent]
})
export class AppModule { }
