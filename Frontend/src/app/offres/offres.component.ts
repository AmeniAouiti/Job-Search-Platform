import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../Service/crud.service';
import { Offre } from '../Entities/Offre.Entities';
import { AuthService } from '../Service/Auth.Service';

@Component({
  selector: 'app-offres',
  templateUrl: './offres.component.html',
  styleUrls: ['./offres.component.css']
})
export class OffresComponent implements OnInit {
  offres: Offre[] = []; // Holds job offers

  constructor(private service: CrudService, private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.getOffres();
  }

  getOffres() {
    this.service.getOffres().subscribe((data) => {
      this.offres = data;
    });
  }

  postuler(offreId: number) {
    const isAuthenticated = this.authService.isAuthenticated(); // Check if user is logged in
  
    if (!isAuthenticated) {
      // Redirect to login page if not authenticated
      this.router.navigate(['/login']);
    } else {
      // If authenticated, navigate to postulation page
      this.router.navigate(['/postulation']);
    }
  }
  
}
