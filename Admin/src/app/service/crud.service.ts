import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Admin } from '../Entities/Admin.Entities';
import { Observable } from 'rxjs';
import { Candidat } from '../Entities/Candidat.Entities';
import { Contact } from '../Entities/Contact.Entities';
import { Offre } from '../Entities/Offre.Entities';

@Injectable({
  providedIn: 'root',
})
export class CrudService {
  
  apiUrl = 'http://localhost:8081/api';
  loginUserUrl = 'http://localhost:8081/api/admin/login';

  constructor(private http: HttpClient) {}
  addAdmin(admin: Admin) {
    return this.http.post<any>(this.apiUrl + '/admin', admin);
  }

  addOffre(offre: Offre){
    return this.http.post<any>(this.apiUrl + '/offre', offre);
  }

  loginAdmin(admin: Admin) {
    return this.http.post<any>(this.loginUserUrl, admin);
  }

  onDeleteAdmin(id: number) {
    const url = `${this.apiUrl + '/admin'}/${id}`;
    return this.http.delete(url);
  }

  
  getAdmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiUrl + '/admin');
  }
  getCandidat(): Observable<Candidat[]> {
    return this.http.get<Candidat[]>(this.apiUrl + '/candidat');
  }
  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + '/contact');
  }
  getOffre(): Observable<Offre[]> {
    return this.http.get<Offre[]>(this.apiUrl + '/offre');
  }
  
  onDeleteCandidat(id: number) {
    const url = `${this.apiUrl + '/candidat'}/${id}`;
    return this.http.delete(url);
  }
  onDeleteContact(id: number) {
    const url = `${this.apiUrl + '/contact'}/${id}`;
    return this.http.delete(url);
  }
  onDeleteOffre(id: number) {
    const url = `${this.apiUrl + '/offre'}/${id}`;
    return this.http.delete(url);
  }

  getUserInfo() {
    var token = localStorage.getItem('myToken');
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(token);
    const expirationDate = helper.getTokenExpirationDate(token);
    const isExpired = helper.isTokenExpired(token);
    var decoded: any;
    return decodedToken?.data;
  }

  updateAdmin(id:number,admin: Admin) {
    const url = `${this.apiUrl+"/admin"}/${id}`
    return this.http.put<any>(url, admin);
  }

  findAdminById(id : number): Observable<Admin> {
    const url = `${this.apiUrl + "/admin"}/${id}`;
    return this.http.get<Admin>(url)
  }
  findOffreById(id : number): Observable<Offre> {
    const url = `${this.apiUrl + "/offre"}/${id}`;
    return this.http.get<Offre>(url)
  }

  updateOffre(id:number,offre: Offre) {
    const url = `${this.apiUrl+"/offre"}/${id}`
    return this.http.put<any>(url, offre);
  }
  isLoggedIn(){

    let token = localStorage.getItem("myToken");

    if (token) {
      return true ;
    } else {
      return false;
    }
  }
}
