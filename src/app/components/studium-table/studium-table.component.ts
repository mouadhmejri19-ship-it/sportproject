import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StadiumService } from '../../services/stadium.service';

@Component({
  selector: 'app-studium-table',
  imports: [],
  templateUrl: './studium-table.component.html',
  styleUrl: './studium-table.component.css'
})
export class StudiumTableComponent {
stadesTab: any = []

  constructor(private router: Router,
    private studiumService: StadiumService
  ) { }

  ngOnInit() {
    this.studiumService.getAllStades().subscribe(
      (data)=>{
        this.stadesTab = data.tab;
      }
    );
  }
  deleteStade(stadeId: any) {
    console.log("Here is stades Tab", this.stadesTab);
   this.studiumService.deleteStade(stadeId).subscribe((response) => {
        console.log("Here is response after Stade delete", response);
        if (response.isDeleted) {
          this.studiumService.getAllStades().subscribe(
            (data) => {
              this.stadesTab = data.tab;
            }
          )
        }
      });
  }

  goToEdit(stadeId: any) {
    this.router.navigate(["editstade/" + stadeId]);
  }

  goToInfo(stadeId: any) {
    // location.replace(page.html)
    // this.router.navigate([`matchInfo/$ {matchId}`]);
    this.router.navigate(['stadeInfo/' + stadeId]);}
}
