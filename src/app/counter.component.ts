import {Component} from '@angular/core'

@Component({
    selector:'app-counter',
    template:`<div> 
    <p>Counter : {{count}}</p>
    <button (click)="increment()">+</button>
    `
})

export class CounterComponent{
count =0;

increment(){
    this.count++
}

reset(){
    this.count = 0
}


}