import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { OffresComponent } from './offres/offres.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegistreComponent } from './registre/registre.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { SuccessComponent } from './success/success.component';
import { PostulationComponent } from './postulation/postulation.component';
import { MesPostulationComponent } from './mes-postulation/mes-postulation.component';
import { AuthService } from './Service/Auth.Service';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'offre', component: OffresComponent },
  { path: 'postulation', component: PostulationComponent, canActivate: [AuthService] },
  {path : 'mespostulation', component: MesPostulationComponent, canActivate: [AuthService]},
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registre', component: RegistreComponent },
  { path: 'success', component: SuccessComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
