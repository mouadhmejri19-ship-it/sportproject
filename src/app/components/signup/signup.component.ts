import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  // Form ID
  signupForm!: FormGroup;
errorMsg: string = "";
  constructor(private formBuilder: FormBuilder, private userService: UserService,
    private router: Router) { }

  ngOnInit() {
    console.log("Here into Signup");
    // Declaration des Attributs
    this.signupForm = this.formBuilder.group({
      firstName: ["", [Validators.required, Validators.minLength(3)]],
      lastName: ["", [Validators.required, Validators.minLength(5)]],
      email: ["", [Validators.required, Validators.email]],
      pwd: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(8)]],
      confirmPwd: [""],
      phone: [""],
    })
  }
  // Method
  signup() {
    console.log("Here is user", this.signupForm.value);
    let path = this.router.url;
    console.log("Here is path", path);
    if (path == "/signup") {
      this.signupForm.value.role = "client";
    } else {
     this.signupForm.value.role = "admin"; 
    }
    
    this.userService.signup(this.signupForm.value).subscribe(
      (data) => {
        console.log("Here is response after signup", data);
        if (data.isAdded) {
          this.router.navigate(["signin"]);
        } else {
         this.errorMsg= "Email Already Exists"; 
        }

      }
    )
  }
}
