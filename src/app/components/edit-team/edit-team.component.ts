import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-edit-team',
  imports: [FormsModule],
  templateUrl: './edit-team.component.html',
  styleUrl: './edit-team.component.css'
})
export class EditTeamComponent {
  obj: any = {};
  constructor(private activatedRoute: ActivatedRoute,
    private router: Router,
    private teamService: TeamService) { }

  ngOnInit() {
    // Get ID from URL
    let id = this.activatedRoute.snapshot.params["mid"];
    this.teamService.getTeamById(id).subscribe((data) => {
        console.log("Here is data from BE", data);
        this.obj = data.obj
      });

  }


  editTeam() {
    this.teamService.editTeam(this.obj).subscribe((response) => {
        console.log("Here is response after team Update", response);
        this.router.navigate(["admin"]);
      });
  }
}
