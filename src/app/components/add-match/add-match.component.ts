import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatchService } from '../../services/match.service';
import { response } from 'express';

@Component({
  selector: 'app-add-match',
  imports: [FormsModule],
  templateUrl: './add-match.component.html',
  styleUrl: './add-match.component.css'
})
export class AddMatchComponent {
  obj: any = {};
  constructor(private matchService: MatchService){}
  addMatch() {
    console.log("Here is match OBJ", this.obj);
    this.matchService.addMatch(this.obj).subscribe(
      (response) => {
        console.log("Here is responce from BE after adding match", response);
      }
    );
    // var T = JSON.parse(localStorage.getItem('matchesTab') || "[]");
    // this.obj.id = this.generateId(T);
    // T.push(this.obj);
    // localStorage.setItem("matchesTab", JSON.stringify(T));
  }

  generateId(Tab:any){
    let max;
    if (Tab.length == 0) {
      max = 0;
    } else {
     max = Tab[0].id;
     for (let i = 0; i < Tab.length; i++) {
      if (Tab[i].id > max) {
        max = Tab[i].id;
      }
      
     } 
    }
    return max+1;
  }
}
