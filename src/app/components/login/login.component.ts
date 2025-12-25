import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router, RouterPreloader } from '@angular/router';
import { jwtDecode } from "jwt-decode";

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // Form ID
  loginForm!: FormGroup;
  constructor(private formBuilder: FormBuilder, private userService: UserService,
    private router: Router
  ) { }
  errorMsg: string = "";
  ngOnInit() {
    console.log("Here into Login");
    // Declaration des Attributs
    this.loginForm = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
      pwd: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(8)]],
    })
  }
  // Method
  login() {
    console.log("Here is user", this.loginForm.value);
    this.userService.login(this.loginForm.value).subscribe(
      (response) => {
        console.log("Here is response from BE", response.msg);
        if (response.msg != "2") {
          this.errorMsg = "Invalid Email/PWD";
        } else {
         if (response.role == "client") {
          this.router.navigate([""]);
         } else {
         this.router.navigate(["admin"]); 
         } 
        }
      }
    )

  }
}
