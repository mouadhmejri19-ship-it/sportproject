import { Component } from '@angular/core';
import { CupEventComponent } from '../cup-event/cup-event.component';
import { ResultComponent } from '../result/result.component';
import { NewsComponent } from '../news/news.component';
import { StandingsComponent } from '../standings/standings.component';
import { BlogComponent } from '../blog/blog.component';

@Component({
  selector: 'app-home',
  imports: [CupEventComponent,ResultComponent,NewsComponent,StandingsComponent,BlogComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
matchObj: any={ id: 1, scoreOne: 4, scoreTwo: 0, teamOne: "RMD", teamTwo: "FCB" }
}
