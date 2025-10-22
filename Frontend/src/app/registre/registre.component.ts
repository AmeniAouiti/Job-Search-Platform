import { Component, OnInit } from '@angular/core';
import { Candidat } from '../Entities/Candidat.Entities';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../Service/crud.service';

@Component({
  selector: 'app-registre',
  templateUrl: './registre.component.html',
  styleUrls: ['./registre.component.css']
})
export class RegistreComponent implements OnInit {
  messageCommande = '';
  loading: boolean = false; // Added loading state
  error: string | null = null; // Added error state

  CandidatForm: FormGroup;

  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    let formControls = {
      nom: new FormControl('', [Validators.required]),
      prenom: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      mdp: new FormControl('', [Validators.required]),
      telephone: new FormControl('', [Validators.required]),
    };
    this.CandidatForm = this.fb.group(formControls);
  }

  get nom() {
    return this.CandidatForm.get('nom');
  }

  get prenom() {
    return this.CandidatForm.get('prenom');
  }

  get email() {
    return this.CandidatForm.get('email');
  }

  get mdp() {
    return this.CandidatForm.get('mdp');
  }

  get telephone() {
    return this.CandidatForm.get('telephone');
  }

  addNewCandidat() {
    let data = this.CandidatForm.value;
    let candidat = new Candidat(
      undefined,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.telephone
    );

    // Check if form data is missing
    if (!data.nom || !data.prenom || !data.email || !data.mdp || !data.telephone) {
      this.messageCommande = `<div class="alert alert-warning" telephone="alert">
        Tous les champs sont obligatoires!
      </div>`;
      return;
    }

    this.loading = true; // Start the loading spinner
    this.error = null; // Reset error state

    this.service.addCandidat(candidat).subscribe(
      (res) => {
        this.messageCommande = `<div class="alert alert-success" telephone="alert">
          Candidat ajouté avec succès !
        </div>`;
        this.loading = false; // Stop loading
        this.router.navigate(['/login']);
      },
      (err) => {
        console.error(err);
        this.error = 'Erreur du serveur. Veuillez réessayer plus tard.';
        this.loading = false; // Stop loading on error
        this.messageCommande = `<div class="alert alert-danger" telephone="alert">
          ${this.error}
        </div>`;
      }
    );
  }

  ngOnInit(): void {}
}
