import { Component, EventEmitter, Input, Output } from '@angular/core'

@Component({
    selector:'app-home',
    templateUrl: './home.component.html',
    styles:['h1 {color: blue ;}']
})

export class UserComponent {

@Output() studentEvent = new EventEmitter<string>();

sendStudent(){
    this.studentEvent.emit("Simran");
}





@Input() nameabc:string ='';




    // name ='Amandeep'

    // changename(){
    //     this.name = "Prashanthi"
    // }

    // ngOnInit(){
    //  console.log("inside init for componetn")
    // }
    
}
