import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email=''
  password=''
  error=false

  constructor(private auth:AuthService,private router:Router){

  }


  login(){
       this.auth.login(this.email,this.password).subscribe(success=>{
        if(success){
          this.router.navigate(['/dashboard'])
        }else{
          this.error= true
        }
       })


  }
}
