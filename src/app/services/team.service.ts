import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TeamService {

    // Backend Adress (adress de destination du backend / serveur)
  teamURL : string = "http://localhost:3000/teams";
  // httpClient : bostagi
  constructor(private httpClient:HttpClient) { }

  // Req 1: Get All Teams
  // Respense : Array of Teams
  getAllTeams(){
    return this.httpClient.get<{tab: any, nbr: number}>(this.teamURL);
  }

  // Req 2: Get Team By ID
  // Respense : One Object
  getTeamById(id: any){
    return this.httpClient.get<{obj: any , msg: string}>(this.teamURL + "/" + id);
  }

  // Req 3: Delete Team By ID
  // Respense : true/False || deleted/Not Deleted
  deleteTeam(id: any){
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.teamURL + "/" + id);
  }

  // Req 4: Add Team
  // Respense : Created object || true/False || added/Not added
  addTeam(obj: any){
    return this.httpClient.post<{msg: string}>(this.teamURL, obj);
  }

  // Req 4: Edit Team
  // Respense : true/False || edited/Not edited
  editTeam(newobj: any){
    return this.httpClient.put<{ msg: string }>(this.teamURL, newobj);
  }
}
