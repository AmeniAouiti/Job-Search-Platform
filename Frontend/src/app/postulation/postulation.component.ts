import { Component, OnInit } from '@angular/core';
import { CrudService } from '../Service/crud.service';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-postulation',
  templateUrl: './postulation.component.html',
  styleUrls: ['./postulation.component.css'],
})
export class PostulationComponent implements OnInit {
  user: any;

  userFile: any;
  message?: String;

  imgURL: any;
  imagePath: any;
  offreId: number | null = null;
  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {}

  postulation() {
    this.message = `<div class="alert alert-primary" role="alert">en cours de télechargement ...</div>`;
    if (this.imgURL != undefined) {
      let RQ: any = {};
      RQ.idOffre = this.offreId;
      RQ.idCandidat = this.service.getUserInfo()?.id;
      RQ.cv = this.imgURL;
      console.log(RQ);
      this.service.addpostulation(RQ).subscribe(
        (data) => {
          this.message = `<div class="alert alert-succes" role="alert">Ajouter avec succée ...</div>`;
          this.redirect();
        },
        (err) => {
          this.message = `<div class="alert alert-danger" role="alert"> echec d'ajout </div>`;
          this.redirect();
        }
      );
    }
  }
  redirect() {
    setTimeout(() => {
      this.message = '';
      this.router.navigate(['/mespostulation']).then(() => {
        window.location.reload();
      });
    }, 3000);
  }
  OnSelectFile(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.userFile = file;
      var mimeType = event.target.files[0].type;
      var reader = new FileReader();
      this.imagePath = file;
      reader.readAsDataURL(file);
      reader.onload = (_event) => {
        this.imgURL = reader.result;
        console.log(this.imgURL);
      };
    }
  }
  ngOnInit(): void {
    // Get the job (offreId) from query parameters
    this.rout.queryParams.subscribe((params) => {
      this.offreId = params['offreId'];
      console.log('Applying for job with ID:', this.offreId);
    });

  }
}
