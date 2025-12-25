import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { PlayerService } from '../../services/player.service';

@Component({
  selector: 'app-players-table',
  imports: [NgFor],
  templateUrl: './players-table.component.html',
  styleUrl: './players-table.component.css'
})
export class PlayersTableComponent {
playersTab: any = []
  constructor(private router: Router,
    private playerService: PlayerService
  ) { }

  ngOnInit() {
    this.playerService.getAllPlayers().subscribe(
      (data) => { 
        console.log("Here is data from BE", data);
        this.playersTab = data.tab;
      }
    );
  }
  deletePlayer(playerId: any) {
    console.log("Here is players Tab", this.playersTab);
    this.playerService.deletePlayer(playerId).subscribe((response) => {
        console.log("Here is response after Player delete", response);
        if (response.isDeleted) {
          this.playerService.getAllPlayers().subscribe(
            (data) => {
              this.playersTab = data.tab;
            }
          )
        }
      });
  }

  goToEdit(playerId: any) {
    this.router.navigate(["editPlayer/" + playerId]);
  }
}
