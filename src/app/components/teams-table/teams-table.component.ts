import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-teams-table',
  imports: [NgFor],
  templateUrl: './teams-table.component.html',
  styleUrl: './teams-table.component.css'
})
export class TeamsTableComponent {
  teamsTab: any = []

  constructor(private router: Router,
    private teamService: TeamService
  ) { }

  ngOnInit() {
    this.teamService.getAllTeams().subscribe(
      (data)=>{
        this.teamsTab = data.tab;
      }
    );
  }
  deleteTeam(teamId: any) {
    console.log("Here is teams Tab", this.teamsTab);
   this.teamService.deleteTeam(teamId).subscribe((response) => {
        console.log("Here is response after Team delete", response);
        if (response.isDeleted) {
          this.teamService.getAllTeams().subscribe(
            (data) => {
              this.teamsTab = data.tab;
            }
          )
        }
      });
  }

  goToEdit(teamId: any) {
    this.router.navigate(["editTeam/" + teamId]);
  }

  goToInfo(teamId: any) {
    // location.replace(page.html)
    // this.router.navigate([`matchInfo/$ {matchId}`]);
    this.router.navigate(['teamInfo/' + teamId]);}

}
