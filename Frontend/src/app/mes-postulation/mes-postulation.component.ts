import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../Service/crud.service';

@Component({
  selector: 'app-mes-postulation',
  templateUrl: './mes-postulation.component.html',
  styleUrls: ['./mes-postulation.component.css']
})
export class MesPostulationComponent implements OnInit {

  listepostulation:any=[]
  constructor(private service:CrudService , private router : Router) { }
  
  ngOnInit(): void {
    this.service.getAllPostulationbyCandidatId().subscribe((data:any)=>{
      console.log(data)
      this.listepostulation=data;
    })
  }
}
