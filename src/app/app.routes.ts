import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cards } from './cards/cards';
import { Contact } from './contact/contact';
import { Feedback } from './feedback/feedback';
import { Product } from './product/product';

export const routes: Routes = [
    {path:"",component:Home},
    {path:'cards',component:Cards},
    {path:'contact',component:Contact},
    {path:'feedback',component:Feedback},
    {path:'product',component:Product}
    

];
