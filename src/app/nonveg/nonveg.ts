import { Component } from '@angular/core';

@Component({
  selector: 'app-nonveg',
  standalone: false,
  templateUrl: './nonveg.html',
  styleUrl: './nonveg.css',
})
export class Nonveg {
 nonVegItems = [
{
name:'Chicken Biryani',
price:299,
image:'https://images.unsplash.com/photo-1701579231349-d7459c40919d?w=500'
},
{
name:'Butter Chicken',
price:329,
image:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'
},
{
name:'Tandoori Chicken',
price:349,
image:'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500'
},
{
name:'Fish Fry',
price:289,
image:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500'
}
];
}
