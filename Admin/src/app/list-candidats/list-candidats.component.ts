import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Candidat } from '../Entities/Candidat.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-candidats',
  templateUrl: './list-candidats.component.html',
  styleUrls: ['./list-candidats.component.css']
})
export class ListCandidatsComponent {

  role:String
  listCandidat: Candidat[];
 
  constructor(private service:CrudService,private router:Router ) { }


  //supprimer
  Deletecandidat(candidat: Candidat){
    if(confirm("Voulez vous supprimer cet admin avec l'ID " + candidat.id + " ?")) {
     
      this.service.onDeleteCandidat(candidat.id).subscribe(() => {
        this.router.navigate(['/candidat']).then(() => {
          window.location.reload()
        })
      })
   
  }
}
  ngOnInit(): void {
    this.role=localStorage.getItem("role")as string;
    this.service.getCandidat().subscribe(candidat => {
      this.listCandidat = candidat
    })
  }

}
