import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { response } from 'express';

@Component({
  selector: 'app-edit-match',
  imports: [FormsModule],
  templateUrl: './edit-match.component.html',
  styleUrl: './edit-match.component.css'
})
export class EditMatchComponent {
  obj: any = {};
  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private matchService: MatchService) { }

  ngOnInit() {
    // Get ID from URL
    let id = this.activatedRoute.snapshot.params["mid"];
    this.matchService.getMatchById(id).subscribe(
      (data) => {
        console.log("Here is data from BE", data);
        this.obj = data.obj
      }
    );
    // Get matches from ls
    // let matches = JSON.parse(localStorage.getItem('matchesTab') || "[]");
    // for (let i = 0; i < matches.length; i++) {
    //   if (matches[i].id == id) {
    //     this.obj = matches[i];
    //     break;
    //   }

    // }
  }


  editMatch() {
    console.log("Here is new values", this.obj);
    this.matchService.editMatch(this.obj).subscribe(
      (response) => {
        console.log("Here is response after Match Update", response);
        this.router.navigate(["admin"]);
      }
    );
    // let matches = JSON.parse(localStorage.getItem('matchesTab') || "[]");
    // for (let i = 0; i < matches.length; i++) {
    //   if (matches[i].id == this.obj.id) {
    //     matches[i] = this.obj;
    //     break;
    //   }
    // }
    // localStorage.setItem("matchesTab", JSON.stringify(matches));
  }
}
