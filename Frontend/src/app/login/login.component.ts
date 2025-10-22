import { Component, OnInit } from '@angular/core';
import { Candidat } from '../Entities/Candidat.Entities';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../Service/crud.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  messageCommande = '';
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: CrudService,
    private router: Router
  ) {
    let formControls = {
      email: new FormControl('', [Validators.required, Validators.email]),
      mdp: new FormControl('', [Validators.required]),
    };

    this.loginForm = this.fb.group(formControls);
  }

  get email() {
    return this.loginForm.get('email');
  }
  
  get mdp() {
    return this.loginForm.get('mdp');
  }

  ngOnInit(): void {}

  login() {
    let data = this.loginForm.value;
    console.log(data);

    // Create Candidat instance
    let candidat = new Candidat(null, null, null, data.email, data.mdp, null);
    console.log(candidat);

        if (data.email == 0 || data.mdp == 0) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">
        service en panne!!!! 
      </div>`;
    } else {
      this.service.loginCandidat(candidat).subscribe(
        (res) => {
          console.log(res);
          let token = res.name;
          localStorage.setItem('myName', res.name);
          this.router.navigate(['/postulation']).then(() => window.location.reload());
        },

        (err) => {
          console.log(err);
          this.messageCommande = `<div class="alert alert-warning" role="alert">
          service en panne!!!! 
        </div>`;
        }
      );
    }
  }
}
