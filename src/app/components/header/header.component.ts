import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  use: any ={};
  isLoggedIn(): boolean {
    let jwt = localStorage.getItem("token");
    if (jwt) {
      this.user = jwtDecode(jw);

    }
    return !!jwt;
  }
}
