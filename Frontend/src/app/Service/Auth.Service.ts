import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements CanActivate {
  
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('myToken');
    
    if (token) {
      // User is authenticated, allow route access
      return true;
    } else {
      // User is not authenticated, redirect to login page
      this.router.navigate(['/login']);
      return false;
    }
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('userName');
    return !!token; // Returns true if token exists
  }
}
