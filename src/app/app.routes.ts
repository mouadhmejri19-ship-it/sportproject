import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { HomeComponent } from './components/home/home.component';
import { AddMatchComponent } from './components/add-match/add-match.component';
import { AddTeamComponent } from './components/add-team/add-team.component';
import { AdminComponent } from './components/admin/admin.component';
import { MatchesComponent } from './components/matches/matches.component';
import { AddPlayerComponent } from './components/add-player/add-player.component';
import { MatchInfoComponent } from './components/match-info/match-info.component';
import { EditMatchComponent } from './components/edit-match/edit-match.component';
import { EditTeamComponent } from './components/edit-team/edit-team.component';
import { InfoTeamComponent } from './components/info-team/info-team.component';
import { EditPlayerComponent } from './components/edit-player/edit-player.component';
import { SearchMatchesComponent } from './components/search-matches/search-matches.component';
import { TeamsComponent } from './components/teams/teams.component';
import { PlayersComponent } from './components/players/players.component';
import { StadiumComponent } from './components/stadium/stadium.component';
import { AddStudiumComponent } from './components/add-studium/add-studium.component';

export const routes: Routes = [
    // http://localhost:4200 => hFome s'affiche
    {path:"", component:HomeComponent},
    // http://localhost:4200/signin => login s'affiche
    {path:"signin", component:LoginComponent},
    // http://localhost:4200/signup => signup s'affiche
    {path:"signup", component:SignupComponent},
    {path:"signupAdmin", component:SignupComponent},
    {path:"addMatch", component:AddMatchComponent},
    {path:"addTeam", component:AddTeamComponent},
    {path:"admin", component:AdminComponent},
    {path:"matches", component:MatchesComponent},
    {path:"player", component:AddPlayerComponent},
    {path:"matchInfo/:id", component:MatchInfoComponent},
    {path:"editMatch/:mid", component:EditMatchComponent},
    {path:"editTeam/:mid", component:EditTeamComponent},
    {path:"teamInfo/:id", component:InfoTeamComponent},
    {path:"editPlayer/:mid", component:EditPlayerComponent},
    {path:"searchMatches", component:SearchMatchesComponent},
    {path:"teams", component:TeamsComponent},
    {path:"players", component:PlayersComponent},
    {path:"stades", component:StadiumComponent},
    {path:"addStades", component:AddStudiumComponent},
];
