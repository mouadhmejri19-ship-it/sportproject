import { Component } from '@angular/core';
import { ResultComponent } from '../result/result.component';
import { ActivatedRoute } from '@angular/router';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-info-team',
  imports: [ResultComponent],
  templateUrl: './info-team.component.html',
  styleUrl: './info-team.component.css'
})
export class InfoTeamComponent {
  foundTeam: any = {};
  constructor(private activatedRoute: ActivatedRoute,
    private teamService: TeamService
  ) { }
  ngOnInit() {

    // Get ID from Path
    let teamId = this.activatedRoute.snapshot.params['id'];
    this.teamService.getTeamById(teamId).subscribe();
  }
}
