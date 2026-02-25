import { Routes } from '@angular/router';
import { HomeComponentNew } from './pages/home/home.component';
import { ContactusComponent } from './pages/contactus/contactus.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { UserComponent } from './home.component';

export const routes: Routes = [
    {path:'' ,component:HomeComponentNew},
    {path:'contact' ,component:ContactusComponent},
    {path:'users',component:UserComponent},
    {path:'**',component:PagenotfoundComponent}
];
