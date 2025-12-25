import { Component } from '@angular/core';
import { StadiumService } from '../../services/stadium.service';
import { ResultComponent } from '../result/result.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-stadium',
  imports: [ResultComponent, NgFor],
  templateUrl: './stadium.component.html',
  styleUrl: './stadium.component.css'
})
export class StadiumComponent {
constructor(private stadiumservice : StadiumService){}
  stades: any = [];
  ngOnInit(){
    this.stadiumservice.getAllStades().subscribe(
    (data) => {
      console.log("Here is data from BE", data);
      this.stades = data.tab;
    }
  );
  }
}
