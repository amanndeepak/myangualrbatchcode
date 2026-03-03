import { Injectable } from '@angular/core';


export type Product={
  id:number;
  name:string;
  price:number;
  description:string;
}




@Injectable({
  providedIn: 'root'
})

export class ApiService {

  constructor() { }


  private readonly products :Product[]=[
   { id:1, name:"Laptop",price:75000,description:'Fast laption for dev and office'},
    { id:2, name:"Phone",price:35000,description:'GOod Camera + battry'},
     { id:3, name:"headphone",price:7000,description:'Fast laption for dev and office'},
      { id:4, name:"Keyboard",price:2500,description:'Fast laption for dev and office'}
  ]

  getProcuct():Product[]{
    return this.products
  }

  getProductById(id:number): Product | undefined{
    return this.products.find(p=>p.id ==id);
  }
 

}
