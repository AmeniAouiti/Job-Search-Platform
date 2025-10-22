import { Component } from '@angular/core';
import { Offre } from '../Entities/Offre.Entities';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';


@Component({
  selector: 'app-list-offres',
  templateUrl: './list-offres.component.html',
  styleUrls: ['./list-offres.component.css']
})
export class ListOffresComponent {

  listOffre: Offre[];
  offre: string;
 
  constructor(private service:CrudService,private router:Router ) { }


  //supprimer
  DeleteOffre(offre: Offre){
    if(confirm("Voulez vous supprimer cet admin avec l'ID " + offre.id + " ?")) {
     
      this.service.onDeleteOffre(offre.id).subscribe(() => {
        this.router.navigate(['/offre']).then(() => {
          window.location.reload()
        })
      })
   
  }
}
ModifierOffre(offre: Offre){
  this.router.navigate(['/modifieroffre', offre]);
  }

  ngOnInit(): void {
    this.offre=localStorage.getItem("offre")as string;
    this.service.getOffre().subscribe(offre => {
      this.listOffre = offre
    })
  }

}
