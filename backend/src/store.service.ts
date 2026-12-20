import {
  Injectable, UnauthorizedException, BadRequestException,
  NotFoundException, OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import { Product } from './product.entity';
import { CartItem } from './cart-item.entity';
import { Order } from './order.entity';

@Injectable()
export class StoreService implements OnModuleInit {
  // Demo login tokens are in memory. Products, cart and orders use SQLite.
  sessions = new Map<string, { email: string; role: string }>();

  constructor(
    @InjectRepository(Product) private products: Repository<Product>,
    @InjectRepository(CartItem) private cart: Repository<CartItem>,
    @InjectRepository(Order) private orders: Repository<Order>,
  ) {}

  // Insert sample products only the first time the database is created.
  async onModuleInit() {
    if (await this.products.count() === 0) {
      await this.products.save([
        { name: 'Wireless Earbuds', price: 3499 },
        { name: 'Power Bank', price: 2999 },
        { name: 'Smart Watch', price: 4999 },
        { name: 'Bluetooth Speaker', price: 2499 },
      ]);
    }
  }

  login(body: any) {
    const users = [
      { email: 'admin@apnacart.pk', password: 'admin123', role: 'admin' },
      { email: 'customer@apnacart.pk', password: 'customer123', role: 'customer' },
    ];
    const user = users.find(u => u.email === body?.email && u.password === body?.password);
    if (!user) throw new UnauthorizedException('Wrong email or password');
    const token = randomUUID();
    this.sessions.set(token, { email: user.email, role: user.role });
    return { token, role: user.role };
  }

  findUser(token: string) { return this.sessions.get(token); }

  getProducts() {
    console.log('6. Service: getting products from SQLite');
    return this.products.find();
  }

  async getProduct(id: number) {
    const product = await this.products.findOneBy({ id });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async addProduct(body: any) {
    if (!body?.name || typeof body.name !== 'string' || !(Number(body.price) > 0))
      throw new BadRequestException('Name and positive price required');
    return this.products.save({ name: body.name, price: Number(body.price) });
  }

  async updateProduct(id: number, body: any) {
    const product = await this.getProduct(id);
    if (body?.name !== undefined) {
      if (typeof body.name !== 'string' || !body.name.trim())
        throw new BadRequestException('Name required');
      product.name = body.name;
    }
    if (body?.price !== undefined) {
      if (!(Number(body.price) > 0)) throw new BadRequestException('Price must be positive');
      product.price = Number(body.price);
    }
    return this.products.save(product);
  }

  async deleteProduct(id: number) {
    await this.getProduct(id);
    await this.products.delete(id);
    // Clear cart entries for a deleted product.
    await this.cart.delete({ productId: id });
    return { message: 'Product deleted' };
  }

  async getCart(email: string) {
    const entries = await this.cart.findBy({ email });
    const result = [];
    for (const entry of entries) {
      const product = await this.products.findOneBy({ id: entry.productId });
      if (product) result.push({ ...product, quantity: entry.quantity });
    }
    return result;
  }

  async addToCart(body: any, email: string) {
    const product = await this.getProduct(Number(body?.productId));
    let item = await this.cart.findOneBy({ productId: product.id, email });
    if (item) item.quantity++;
    else item = this.cart.create({ productId: product.id, email, quantity: 1 });
    await this.cart.save(item);
    return this.getCart(email);
  }

  async editCart(id: number, body: any, email: string) {
    const item = await this.cart.findOneBy({ productId: id, email });
    if (!item) throw new NotFoundException('Cart item not found');
    const quantity = Number(body?.quantity);
    if (!Number.isInteger(quantity) || quantity < 1)
      throw new BadRequestException('Quantity must be 1 or more');
    item.quantity = quantity;
    await this.cart.save(item);
    return this.getCart(email);
  }

  async removeFromCart(id: number, email: string) {
    const item = await this.cart.findOneBy({ productId: id, email });
    if (!item) throw new NotFoundException('Cart item not found');
    await this.cart.remove(item);
    return this.getCart(email);
  }

  async checkout(body: any, email: string) {
    const items = await this.getCart(email);
    if (items.length === 0) throw new BadRequestException('Cart is empty');
    if (!body?.address) throw new BadRequestException('Address required');
    const total = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const order = await this.orders.save({
      customer: body.name || email, address: body.address, items, total,
    });
    await this.cart.delete({ email });
    return order;
  }

  getOrders() { return this.orders.find(); }
}
