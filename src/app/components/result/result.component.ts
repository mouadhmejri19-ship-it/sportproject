import { NgClass, NgStyle } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [NgStyle, NgClass],
  templateUrl: './result.component.html',
  styleUrl: './result.component.css'
})
export class ResultComponent {

  @Input() obj: any={};
scoreColor(a : number, b : number){
  if (a>b) {
    return 'green';
  } else if (a<b) {
    return 'orange';
  } 
  return'blue';
}
}
