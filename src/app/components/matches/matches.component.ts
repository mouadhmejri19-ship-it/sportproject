import { Component } from '@angular/core';
import { ResultComponent } from '../result/result.component';
import { NgFor } from '@angular/common';
import { MatchService } from '../../services/match.service';


@Component({
  selector: 'app-matches',
  imports: [ ResultComponent, NgFor],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent {
  constructor(private matchservice : MatchService){}
  matches: any = [];
  ngOnInit(){
    this.matchservice.getAllMatches().subscribe(
    (data) => {
      console.log("Here is data from BE", data);
      this.matches = data.tab;
    }
  );
  }

}
