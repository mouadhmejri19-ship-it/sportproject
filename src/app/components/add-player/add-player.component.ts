import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { TeamService } from '../../services/team.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-add-player',
  imports: [FormsModule, NgFor],
  templateUrl: './add-player.component.html',
  styleUrl: './add-player.component.css'
})
export class AddPlayerComponent {
  obj: any = {};
  teamsTab: any = [];
  constructor(private playerService: PlayerService, private teamService: TeamService){}
ngOnInit(){
  this.teamService.getAllTeams().subscribe(
    (data)=> {
      console.log("Here is all team from BE", data.tab);
      this.teamsTab = data.tab;
      
    }
  )
}

  addPlayer() {
    console.log("Here is player OBJ", this.obj);
    this.playerService.addPlayer(this.obj).subscribe((response) => {
        console.log("Here is responce from BE after adding player", response);
      });
  }

  
}
