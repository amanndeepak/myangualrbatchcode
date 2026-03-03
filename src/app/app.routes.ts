import { Routes } from '@angular/router';
import { HomeComponent } from './feature/home/home.component';


// preload flag 
export const routes: Routes = [
 
    {path:'', component:HomeComponent, pathMatch:'full'}  , // Eager loading


    {path:'products',loadChildren:()=> import('./feature/products/products.routes').then(m => m.PRODUCTS_ROUTES) 
        // , data: {preload : true}
    }, // Lazy Loading,



    {path:'**' , redirectTo:''}




];
