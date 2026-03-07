import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userUrl="/users.json"

  constructor(private http:HttpClient) { }

  login(email:string,password:string){
    return this.http.get<any[]>(this.userUrl).pipe(
      map(users => {
        const user = users.find(
        u => u.email == email && u.password ==password
      )
      if (user){
       localStorage.setItem('user', JSON.stringify(user))
       return true
      }
      return false
     }
    ))
  }

  isLoggedIn(){
    return localStorage.getItem('user')
  }

  logout(){
    localStorage.removeItem('user')
  }


  getUser(){


    // const data = localStorage.getItem('user');
    // return data? JSON.parse(data) : null

    return JSON.parse(localStorage.getItem('user') || '{}')
  }



//   [Object object] -> | json -> stringfy

// [Object object] <- parse













}
