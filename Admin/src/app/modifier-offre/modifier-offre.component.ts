import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Offre } from '../Entities/Offre.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-offre',
  templateUrl: './modifier-offre.component.html',
  styleUrls: ['./modifier-offre.component.css']
})
export class ModifierOffreComponent {

  OffreForm: FormGroup;
  userFile: any;
  message: any;
  imagePath: any;
  imgURL: any;

  updateForm: FormGroup;
  id: number;
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private service: CrudService,
    private route: Router,
    private router: ActivatedRoute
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
  ngOnInit(): void {
    this.loading = true; // Start loading spinner
    let idEvent = this.router.snapshot.params['id'];
    this.id = idEvent;
    
    this.service.findOffreById(idEvent).subscribe({
      next: (result) => {
        let event = result;
        this.updateForm.patchValue({
          nom: event.nom,
          adresse: event.adresse,
          email: event.email,
          image: event.image,
          description: event.description,
          genre: event.genre,
          experience: event.experience
        });
        this.loading = false; // Stop loading spinner
      },
      error: (err) => {
        console.error('Error fetching admin details', err);
        this.error = 'Failed to load admin details. Please try again.';
        this.loading = false;
      }
    });

    
  }

  updateOffre() {
    if (this.updateForm.invalid) {
      return; // Prevent submission if the form is invalid
    }
    
    let data = this.updateForm.value;
    let offre = new Offre(this.id, data.nom, data.adresse, data.email, this.imgURL, data.description, data.genre, data.experience);

    this.service.updateOffre(this.id, offre).subscribe({
      next: (res) => {
        console.log('Offre updated successfully', res);
        this.route.navigate(['/offre']);
      },
      error: (err) => {
        console.error('Error updating offre', err);
        this.error = 'Failed to update offre. Please try again.';
      }
    });
  }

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
