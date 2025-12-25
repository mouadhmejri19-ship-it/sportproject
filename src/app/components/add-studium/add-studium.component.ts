import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StadiumService } from '../../services/stadium.service';

@Component({
  selector: 'app-add-studium',
  imports: [FormsModule],
  templateUrl: './add-studium.component.html',
  styleUrl: './add-studium.component.css'
})
export class AddStudiumComponent {
obj: any = {};
  constructor(private stadiumService: StadiumService) { }

  addStade() {
    console.log("Here is Stade OBJ", this.obj);
    this.stadiumService.addStade(this.obj).subscribe((response) => {
        console.log("Here is responce from BE after adding Stade", response);
      });
  }
}
