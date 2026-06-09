import { Component } from '@angular/core';

@Component({
  selector: 'app-drinks',
  standalone: false,
  templateUrl: './drinks.html',
  styleUrl: './drinks.css',
})
export class Drinks {


drinks = [
{
name:'Mojito',
price:129,
image:'https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=500'
},
{
name:'Cold Coffee',
price:149,
image:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
},
{
name:'Orange Juice',
price:99,
image:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500'
},
{
name:'Chocolate Shake',
price:159,
image:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500'
}
];
}
