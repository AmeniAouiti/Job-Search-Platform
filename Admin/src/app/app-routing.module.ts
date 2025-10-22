import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { LoginComponent } from './login/login.component';
import { HomePageComponent } from './home-page/home-page.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ListCandidatsComponent } from './list-candidats/list-candidats.component';
import { ListContactComponent } from './list-contact/list-contact.component';
import { ListOffresComponent } from './list-offres/list-offres.component';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { AjouterOffreComponent } from './ajouter-offre/ajouter-offre.component';
import { ModifierOffreComponent } from './modifier-offre/modifier-offre.component';
import { AuthGuard } from './service/Auth.service';

const routes: Routes = [
  { path: '', component: HomePageComponent, canActivate: [AuthGuard] }, //// Redirect to ajouteradmin if the path is admin
  {
    path: 'ajouteradmin',
    component: AjouterAdminComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'modifier',
    component: ModifierAdminComponent,
    canActivate: [AuthGuard],
  },
  { path: 'admin', component: ListeAdminComponent, canActivate: [AuthGuard] },
  {
    path: 'candidat',
    component: ListCandidatsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'contact',
    component: ListContactComponent,
    canActivate: [AuthGuard],
  },
  { path: 'offre', component: ListOffresComponent, canActivate: [AuthGuard] },
  {
    path: 'ajouteroffre',
    component: AjouterOffreComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'modifieroffre',
    component: ModifierOffreComponent,
    canActivate: [AuthGuard],
  },
  { path: 'login', component: LoginComponent },
  { path: '**', component: NotFoundComponent, canActivate: [AuthGuard] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
