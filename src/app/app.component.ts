import { AfterViewInit, Component, ElementRef, inject, QueryList, viewChild, ViewChild, ViewChildren } from '@angular/core';
import { RouterOutlet ,RouterLink} from '@angular/router';
import {FormBuilder, FormsModule,ReactiveFormsModule, Validators} from '@angular/forms'
import {CommonModule} from '@angular/common'
import { HeaderComponent } from './shared/component/header/header.component';





// import {} from '..mynewcustomdir.directive/'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent{
  
}