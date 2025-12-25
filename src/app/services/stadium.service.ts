import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StadiumService {

  // Backend Adress (adress de destination du backend / serveur)
    stadeURL : string = "http://localhost:3000/stades";
    // httpClient
    constructor(private httpClient:HttpClient) { }
  
    // Req 1: Get All Stades
    // Respense : Array of Stades
    getAllStades(){
      return this.httpClient.get <{tab: any, nbr: number}>(this.stadeURL);
    }
  
    // Req 2: Get Stade By ID
    // Respense : One Object
    getStadeById(id: any){
      return this.httpClient.get<{obj: any , msg: string}>(this.stadeURL + "/" + id);
    }
  
    // Req 3: Delete Stade By ID
    // Respense : true/False || deleted/Not Deleted
    deleteStade(id: any){
      return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.stadeURL + "/" + id);
    }
  
    // Req 4: Add Stade
    // Respense : Created object || true/False || added/Not added
    addStade(obj: any){
      return this.httpClient.post<{msg: string}>(this.stadeURL, obj);
    }
  
    // Req 5: Edit Stade
    // Respense : true/False || edited/Not edited
    editStade(newobj: any){
      return this.httpClient.put <{ msg: string }>(this.stadeURL, newobj);
    }
}
