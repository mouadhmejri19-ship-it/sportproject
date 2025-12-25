import { Component } from '@angular/core';
import { InfoComponent } from '../info/info.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-news',
  imports: [InfoComponent,NgFor],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
  newsTab: any = [
    { img: "images/img_1.jpg", title: "Romolu to stay at Real Nadrid?", name: "Mellissa Allison", avatar: "images/person_1.jpg" },
    { img: "images/img_3.jpg", title: "Kai Nets Double To Secure Comfortable Away Win", name: "Mellissa Allison", avatar: "images/person_1.jpg" },
    { img: "images/img_2.jpg", title: "Dogba set for Juvendu return?", name: "Mellissa Allison", avatar: "images/person_1.jpg" },

  ]
}
