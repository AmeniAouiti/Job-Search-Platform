import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Contact } from '../Entities/Contact.Entities';
import { Candidat } from '../Entities/Candidat.Entities';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Offre } from '../Entities/Offre.Entities';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CrudService {
  apiUrl = 'http://localhost:8081/api';
  apiUrlOffre = 'http://localhost:8081/api/offre';
  loginUserUrl = 'http://localhost:8081/api/candidat/login';

  constructor(private http: HttpClient) {}
  loginCandidat(candidat: Candidat) {
    return this.http.post<any>(this.loginUserUrl, candidat);
  }

  addContact(contact: Contact) {
    return this.http.post<any>(this.apiUrl + '/contact', contact);
  }

  addCandidat(candidat: Candidat) {
    return this.http.post<any>(this.apiUrl + '/candidat', candidat);
  }

  addpostulation(event: any) {
    return this.http.post<any>(this.apiUrl + '/postulation', event);
  }

  getUserInfo() {
    var token = localStorage.getItem('myToken');
    if (token) {
      const helper = new JwtHelperService();
      const decodedToken = helper.decodeToken(token);
      return decodedToken?.data;
    } else {
      return null; // Handle case where no token is found
    }
  }

  getAllPostulationbyCandidatId() {
    return this.http.get<any>(
      'http://localhost:8081/api/postulation/get-all-by-id-Client/' +
        this.getUserInfo()?.id
    );
  }
  getOffres(): Observable<Offre[]> {
    return this.http.get<Offre[]>(this.apiUrlOffre);
  }
}
