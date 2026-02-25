import { AfterViewInit, Component, ElementRef, inject, QueryList, viewChild, ViewChild, ViewChildren } from '@angular/core';
import { RouterOutlet ,RouterLink} from '@angular/router';
import {FormBuilder, FormsModule,ReactiveFormsModule, Validators} from '@angular/forms'
import {CommonModule} from '@angular/common'
import { MynewcustomdirDirective } from './mynewcustomdir.directive';
import { MyreversePipe } from './myreverse.pipe';
import { MultiplyPipe } from './multiply.pipe';
import { UserComponent } from './home.component';
import { MyserviceService, User } from './myservice.service';
import { CounterComponent } from './counter.component';
import { HomeComponentNew } from './pages/home/home.component';
import { ContactusComponent } from './pages/contactus/contactus.component';



// import {} from '..mynewcustomdir.directive/'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule,MynewcustomdirDirective,MyreversePipe,MultiplyPipe,UserComponent,ReactiveFormsModule,CounterComponent,HomeComponentNew,ContactusComponent,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {

  // studentName ="Simran"

// constructor(){
//   console.log("this is constructor")
// }

// ngOnChanges // 
// used when parent send data to child
// ngOnInit() {
//   console.log("inside ngOninit")
// }

// ngDoCheck(){
//   console.log("do check in parent")
// }

// constructor(){}

private fb=inject(FormBuilder); 
userForm = this.fb.group({
  username:['',Validators.required],
  email:['',[Validators.required,Validators.email]]
})
  mydata: any;

submit(){
  console.log(this.userForm.value)
  console.log("my username is :",this.userForm.value.username?.split(""))
  console.log("my email is :",this.userForm.value.email)

}

// userName = "Prashanthi";
// today = new Date();

// user = [
//   {'name':'amandeep', 'addr':'Punjab'},
//   {'name':'simran', 'addr':'Delhi'}]

//   title = 'eve10batch';
//   username ="";
//   isDisabled = false;
//   isChecked = false;
//   ishidden = false;
//   count =0
//   firstName = "";

//   isLoogedIn=false
 

//   items = ["mangos","bananas","apple","pears"]

//   role="asdfhkjhjk"

//   isActive=false

//   incrimentValue(){
//     this.count++
//   }

//   showMessage(){
//     alert("Good Morning :)")
//   }


//   a = "sajdflkjasljflskjafjlasjdfjlsajfdljlsjdfl"


selectedStudent=''

recevedStudent(name:string){
  this.selectedStudent = name

  // console.log("data", name)
}


// submit(form: any){
// console.log("value from forms : -> ",form.value)
// }


// add(x,y){

// }

// add(5,6)
// before angular 17 - ngModule - porviders[myservice]


constructor(private userservice:MyserviceService){}

user:User[]=[]

ngOnInit(){
  this.loadUser();
}


loadUser(){

  this.mydata=this.userservice.getUserData().subscribe({
    next: (mydata)=>{
      this.user = mydata
    },error:(err)=>{ //global error handling
      console.log("error in the api ", err)
    }
  })



}

@ViewChild('titleE1') titleE1!: ElementRef<HTMLHeadingElement>

@ViewChild(CounterComponent) firstCounter!: CounterComponent

@ViewChildren(CounterComponent) allCounter!: QueryList<CounterComponent>


// ___________ view Child and View Childrens ____________-

ngAfterViewInit(){

 console.log("Title Element" , this.titleE1.nativeElement.textContent)
 console.log('FirstCounter' , this.firstCounter.count)
 console.log('All counter ' , this.allCounter.length)


//  this.allCounter.changes.subscribe((list: QueryList<CounterComponent>)=>{console.log("counter changed",list.length)})
}


resetFirstCounter(){
this.firstCounter.reset();

console.log(this.firstCounter.count)
}


resetAllCounters(){
this.allCounter.forEach(c => c.reset())
}


hightlightTitle(){
  this.titleE1.nativeElement.style.backgroundColor="green";
  this.titleE1.nativeElement.style.padding ='8px'
}



}
