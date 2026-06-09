import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Veg } from './veg/veg';
import { Nonveg } from './nonveg/nonveg';
import { Drinks } from './drinks/drinks';
import { Gallery } from './gallery/gallery';
import { About } from './about/about';
const routes: Routes = [
 {
   path: '',
   redirectTo: 'home',
   pathMatch: 'full'
 },
 {
   path: 'home',
   component: Home
 },
 {
   path: 'login',
   component: Login
 },
 {
   path: 'signup',
   component: Signup
 },
 {
   path: 'veg',
   component: Veg
 },
 {
   path: 'nonveg',
   component: Nonveg
 },
 {
   path: 'drinks',
   component: Drinks
 },
 {
   path: 'gallery',
   component: Gallery
 },
 {
   path: 'about',
   component: About
 }
];
@NgModule({
 imports: [RouterModule.forRoot(routes)],
 exports: [RouterModule]
})
export class AppRoutingModule { }