import { Component } from '@angular/core';

import { Product } from '../Modules/produit';
import { CommonModule } from '@angular/common';
import{ ShoppingService} from '../services/shopping-service'
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shopping',
   standalone: true,    
 imports: [CommonModule, RouterLink],
  templateUrl: './shopping.html',
  styleUrl: './shopping.css',
})
export class Shopping {
  products: Product[] = [];  
 categories = ['All', 'Tablets', 'Phones', 'TVs'];
 c :boolean=false;
  
 message: string = '';
private timeoutId?: ReturnType<typeof setTimeout>;


 constructor(private shoppingService: ShoppingService) {
    console.log("Shopping Component Loaded");
    this.products=this.shoppingService.getProducts();
     this.tab=this.products;         
  }

category(){
  this.c=!this.c;
} 

 ajouter(p: Product) {

  this.shoppingService.ajouter(p);

  this.message = `${p.product_title} added to cart successfully!`;

  clearTimeout(this.timeoutId);

  this.timeoutId = setTimeout(() => {
    this.message = '';
  }, 3000);

}
 substract(p:Product){
  this.shoppingService.substract(p);
 }

tab : Product[]=[]
show_products(c: string) {

  const categoryMap: Record<string, string> = {
    'Tablets': 'Tablette',
    'Phones': 'Phone',
    'TVs': 'TV'
  };

  if (c === 'All') {
    this.tab = this.products;
  } else {
    this.tab = this.shoppingService.show_products(categoryMap[c]);
  }
}
}

