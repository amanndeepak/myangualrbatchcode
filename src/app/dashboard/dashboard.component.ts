import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  user;
 

  constructor(private auth: AuthService,private router:Router){
      this.user = this.auth.getUser();
  }



  logout(){
    this.auth.logout();
    this.router.navigate(['/login'])
  }


}
