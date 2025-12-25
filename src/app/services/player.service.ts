import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {

    // Backend Adress (adress de destination du backend / serveur)
  playerURL : string = "http://localhost:3000/players";
  // httpClient : bostagi
  constructor(private httpClient:HttpClient) { }

  // Req 1: Get All players
  // Respense : Array of Players
  getAllPlayers(){
  //  app.get("/players", (req, res) => {
  //      console.log("Business Logic : Get All Players");
  //      player.find().then(
  //       (data) => {
  //          console.log("Here is data from players collection", data);
  //          res.json({player: data, nbr: data.length });
  //       }
  //      )
       
  //  });
  }

  // Req 2: Get Player By ID
  // Respense : One Object
  getPlayerById(id: any){
    return this.httpClient.get<{obj: any , msg: string}>(this.playerURL + "/" + id);
  }

  // Req 3: Delete Player By ID
  // Respense : true/False || deleted/Not Deleted
  deletePlayer(id: any){
    return this.httpClient.delete<{ msg: string, isDeleted: boolean }>(this.playerURL + "/" + id);
  }

  // Req 4: Add Player
  // Respense : Created object || true/False || added/Not added
  addPlayer(obj: any){
    return this.httpClient.post<{msg: string}>(this.playerURL, obj);
  }

  // Req 4: Edit Player
  // Respense : true/False || edited/Not edited
  editPlayer(newobj: any){
    return this.httpClient.put<{ msg: string }>(this.playerURL, newobj);
  }
}
