import { Component } from '@angular/core';

@Component({
  selector: 'app-veg',
  standalone: false,
  templateUrl: './veg.html',
  styleUrl: './veg.css',


})
export class Veg {
vegItems = [
{
name:'Paneer Butter Masala',
price:249,
image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'
},
{
name:'Masala Dosa',
price:149,
image:'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500'
},
{
name:'Veg Biryani',
price:199,
image:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500'
},
{
name:'Paneer Tikka',
price:279,
image:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500'
}
];
}
