import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MatchService {

  // Backend Adress (adress de destination du backend / serveur)
  matchURL : string = "http://localhost:3000/matches";
  // httpClient : bostagi
  constructor(private httpClient:HttpClient) { }

  // Req 1: Get All Matches
  // Respense : Array of Matches
  getAllMatches(){
    return this.httpClient.get <{tab: any, nbr: number}>(this.matchURL);
  }

  // Req 2: Get Match By ID
  // Respense : One Object
  getMatchById(id: any){
    return this.httpClient.get<{obj: any , msg: string}>(this.matchURL + "/" + id);
  }

  // Req 3: Delete Match By ID
  // Respense : true/False || deleted/Not Deleted
  deleteMatch(id: any){
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.matchURL + "/" + id);
  }

  // Req 4: Add Match
  // Respense : Created object || true/False || added/Not added
  addMatch(obj: any){
    return this.httpClient.post<{msg: string}>(this.matchURL, obj);
  }

  // Req 5: Edit Match
  // Respense : true/False || edited/Not edited
  editMatch(newobj: any){
    return this.httpClient.put <{ msg: string }>(this.matchURL, newobj);
  }

  // Req 6: Search Matches By team Name
  // Respense : Array
  searchMatchesByTeamName(obj: any){
    return this.httpClient.post <{ tab: any, msg: string }>(this.matchURL + "/searchMatches", obj);
  }
}
