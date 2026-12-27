import { Injectable } from '@angular/core';
import { Product } from '../Modules/produit';
import { ShoppingCart } from '../Modules/shoppingCart';
import { ShoppingCartItem } from '../Modules/ShoppingCartItem';
import{USER2} from '../Modules/user2'
@Injectable({
  providedIn: 'root'
})
export class ShoppingService {
constructor() {

  const saved = localStorage.getItem('users');

  if (saved) {
    this.users = JSON.parse(saved);
  }

  const active = sessionStorage.getItem('shop.active');

  this.restoreCart(
    active && this.users.some(
      u => u.username === active
    )
      ? active
      : null
  );
}

private Products: Product[] = [

  new Product("AER22", "SAM 12-inch Tablet", 2334,
              "Tablette", "assets/images/tablet.jpg"),

  new Product("EFRRR", "iPhone 14", 11000,
              "Phone", "assets/images/iphone14.jpg"),

  new Product("SQZEE", "48-inch Smart TV", 8000,
              "TV", "assets/images/tv.jpg"),

  new Product("RTVVV", "iPhone 13", 1100,
              "Phone", "assets/images/iphone13.jpg")

];
 private cart = new ShoppingCart();
 private cartKey = 'shop.cart.guest';
 private users: USER2[] = [
  new USER2('Mariam','Mariam123'),
  new USER2('testuser','Test1234')
];
 getUsers():USER2[]{
  return this.users
 }
 getProducts():Product[]{
  return this.Products;
 }
 getCart():ShoppingCart{
  return this.cart;
 } 

ajouter(p: Product) {

  const c = new ShoppingCartItem(p);

  this.cart.AddProduct(c);

  this.saveCart();
}

substract(p: Product) {

  const c = new ShoppingCartItem(p);

  this.cart.Substract(c);

  this.saveCart();
}

 show_products(c:String):Product[] {
 return this.Products.filter(n => n.category.toLowerCase()===c.toLowerCase());

 }
 private saveCart() {

  const rows = this.cart.items_product.map(
    item => ({
      id: item.item_product.get_id(),
      quantity: item.quantity
    })
  );

  localStorage.setItem(
    this.cartKey,
    JSON.stringify(rows)
  );
}

private restoreCart(name: string | null) {

  this.cartKey = name === null
    ? 'shop.cart.guest'
    : 'shop.cart.user:' + name;

  this.cart = new ShoppingCart();

  const raw = localStorage.getItem(this.cartKey);

  if (!raw) return;

  try {

    const rows = JSON.parse(raw);

    if (!Array.isArray(rows)) return;

    for (const row of rows) {

      const product = this.Products.find(
        p => p.get_id() === row?.id
      );

      if (
        !product ||
        !Number.isSafeInteger(row.quantity) ||
        row.quantity < 1
      ) continue;

      const item = new ShoppingCartItem(product);

      item.quantity = row.quantity;

      item.total =
        product.get_price() * row.quantity;

      this.cart.items_product.push(item);

      this.cart.total_prix += item.total;
    }

  } catch {
   
  }
}

selectUser(name: string) {

  sessionStorage.setItem('shop.active', name);

  this.restoreCart(name);
}

AddUser(name: string, password: string): string {

  const username = name.trim();

  if (!username || !password.trim()) {
    return 'Please fill in both fields.';
  }

  const saved = localStorage.getItem('users');

  if (saved) {
    this.users = JSON.parse(saved);
  }

  if (
    this.users.some(
      u => u.username.trim().toLowerCase()
        === username.toLowerCase()
    )
  ) {
    return "This username is already taken.";
  }

  this.users.push(
    new USER2(username, password)
  );

  localStorage.setItem(
    'users',
    JSON.stringify(this.users)
  );

  this.selectUser(username);

  return '';
}
}

