import { Component, OnInit } from '@angular/core';
import { Contact } from '../Entities/Contact.Entities';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../Service/crud.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  messageCommande = '';
  loading: boolean = false; // Added loading state
  error: string | null = null; // Added error state

  ContactForm: FormGroup;

  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    let formControls = {
      nom: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      sujet: new FormControl('', [Validators.required]),
      message: new FormControl('', [Validators.required]),
    };
    this.ContactForm = this.fb.group(formControls);
  }

  get nom() {
    return this.ContactForm.get('nom');
  }

  get email() {
    return this.ContactForm.get('email');
  }

  get sujet() {
    return this.ContactForm.get('sujet');
  }

  get message() {
    return this.ContactForm.get('message');
  }

  addNewContact() {
    let data = this.ContactForm.value;
    let contact = new Contact(
      undefined,
      data.nom,
      data.email,
      data.sujet,
      data.message
    );

    // Check if form data is missing
    if (!data.nom || !data.email || !data.sujet || !data.message) {
      this.messageCommande = `<div class="alert alert-warning" message="alert">
        Tous les champs sont obligatoires!
      </div>`;
      return;
    }

    this.loading = true; // Start the loading spinner
    this.error = null; // Reset error state

    this.service.addContact(contact).subscribe(
      (res) => {
        this.messageCommande = `<div class="alert alert-success" message="alert">
          message envoyée avec success !
        </div>`;
        this.loading = false; // Stop loading
        this.router.navigate(['/success']);
      },
      (err) => {
        console.error(err);
        this.error = 'Erreur du serveur. Veuillez réessayer plus tard.';
        this.loading = false; // Stop loading on error
        this.messageCommande = `<div class="alert alert-danger" message="alert">
          ${this.error}
        </div>`;
      }
    );
  }

  ngOnInit(): void {}
}
