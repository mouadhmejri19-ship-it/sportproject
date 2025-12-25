import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { NgFor } from '@angular/common';
import { ResultComponent } from '../result/result.component';

@Component({
  selector: 'app-teams',
  imports: [NgFor, ResultComponent],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css'
})
export class TeamsComponent {
  constructor(private router: Router,
    private teamService: TeamService) { }
  teamsTab: any = [];


  ngOnInit() {
    this.teamService.getAllTeams().subscribe((data) => {
      console.log("Here is data from BE", data);
      this.teamsTab = data.tab;
    });

  }
}
