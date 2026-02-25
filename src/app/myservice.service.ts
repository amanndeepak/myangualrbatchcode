import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';



export interface User{
  id:number;
  name:string;
  email:string;
}

@Injectable({
  providedIn: 'root' // standalone service - it will create its instance only once  
})



export class MyserviceService {

  constructor(private http:HttpClient) { }

  private apiForData="https://jsonplaceholder.typicode.com/users"
 
  getUserData():Observable<User[]> {
     return this.http.get<User[]>(this.apiForData)
  }

  

}
