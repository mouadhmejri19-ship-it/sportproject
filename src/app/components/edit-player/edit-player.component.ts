import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PlayerService } from '../../services/player.service';

@Component({
  selector: 'app-edit-player',
  imports: [FormsModule],
  templateUrl: './edit-player.component.html',
  styleUrl: './edit-player.component.css'
})
export class EditPlayerComponent {
  obj: any = {};
  constructor(private activatedRoute: ActivatedRoute,
    private router: Router,
    private playerService: PlayerService
  ) { }

  ngOnInit() {
    // Get ID from URL
    let id = this.activatedRoute.snapshot.params["mid"];
    this.playerService.getPlayerById(id).subscribe((data) => {
        console.log("Here is data from BE", data);
        this.obj = data.obj
      });
  }


  editPlayer() {
    this.playerService.editPlayer(this.obj).subscribe((response) => {
        console.log("Here is response after team Update", response);
        this.router.navigate(["admin"]);
      });
  }
}
