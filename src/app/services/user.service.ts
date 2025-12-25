import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userURL: string = "http://localhost:3000/users";
  constructor(private httpClient: HttpClient) { }

  login(obj: any) { 
    return this.httpClient.post<{msg: string , role: string}>(this.userURL + "/login", obj);
  }
  signup(obj: any) {
     return this.httpClient.post<{msg: string , isAdded: boolean}>(this.userURL + "/signup", obj);
   }

}
