import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Offre } from '../Entities/Offre.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-ajouter-offre',
  templateUrl: './ajouter-offre.component.html',
  styleUrls: ['./ajouter-offre.component.css']
})
export class AjouterOffreComponent {

  messageCommande = '';
  loading: boolean = false; // Added loading state
  error: string | null = null; // Added error state

  OffreForm: FormGroup;
  userFile: any;
  message: any;
  imagePath: any;
  imgURL: any;

  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    let formControls = {
      nom: new FormControl('', [Validators.required]),
      adresse: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      image: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      genre: new FormControl('', [Validators.required]),
      experience: new FormControl('', [Validators.required])
    };
    this.OffreForm = this.fb.group(formControls);
  }

  get nom() {
    return this.OffreForm.get('nom');
  }

  get adresse() {
    return this.OffreForm.get('adresse');
  }

  get email() {
    return this.OffreForm.get('email');
  }
  get image(){
    return this.OffreForm.get('image');
  }

  get description() {
    return this.OffreForm.get('description');
  }

  get genre() {
    return this.OffreForm.get('genre');
  }
  get experience(){
    return this.OffreForm.get('experience');
  }

  addNewOffre() {
    let data = this.OffreForm.value;
    let offre = new Offre(
      undefined,
      data.nom,
      data.adresse,
      data.email,
      this.imgURL,
      data.description,
      data.genre,
      data.experience
    );

    // Check if form data is missing
    if (!data.nom || !data.adresse || !data.email || !data.image || !data.description || !data.genre || !data.experience) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">
        Tous les champs sont obligatoires!
      </div>`;
      return;
    }

    this.loading = true; // Start the loading spinner
    this.error = null; // Reset error state

    this.service.addOffre(offre).subscribe(
      (res) => {
        this.messageCommande = `<div class="alert alert-success" role="alert">
          Administrateur ajouté avec succès !
        </div>`;
        this.loading = false; // Stop loading
        this.router.navigate(['/offre']);
      },
      (err) => {
        console.error(err);
        this.error = 'Erreur du serveur. Veuillez réessayer plus tard.';
        this.loading = false; // Stop loading on error
        this.messageCommande = `<div class="alert alert-danger" role="alert">
          ${this.error}
        </div>`;
      }
    );
  }

  ngOnInit(): void {}
  onSelectFile(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.userFile = file;
      var mimeType = event.target.files[0].type;
      if (mimeType.match(/image\/*/) == null) {
        this.message = 'Only images are supported.';
        return;
      }
      var reader = new FileReader();
      this.imagePath = file;
      reader.readAsDataURL(file);
      reader.onload = (_event) => {
        this.imgURL = reader.result;
      };
    }
  }
}
