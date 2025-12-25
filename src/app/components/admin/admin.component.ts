import { Component } from '@angular/core';
import { PlayersTableComponent } from '../players-table/players-table.component';
import { TeamsTableComponent } from '../teams-table/teams-table.component';
import { MatchesTableComponent } from '../matches-table/matches-table.component';
import { UpperCasePipe } from '@angular/common';
import { ReversePipe } from '../../pipes/reverse.pipe';
import { StudiumTableComponent } from '../studium-table/studium-table.component';

@Component({
  selector: 'app-admin',
  imports: [UpperCasePipe, ReversePipe, PlayersTableComponent,TeamsTableComponent,
    StudiumTableComponent,MatchesTableComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
title:string = "Admin Dshboard";

}
