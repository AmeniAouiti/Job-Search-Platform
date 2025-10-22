import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  userName: string | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.userName = localStorage.getItem('userName'); // Get the stored username
  }

  logout() {
    localStorage.clear(); // Clear user data
    this.router.navigate(['/login']); // Redirect to login page
  }
}


