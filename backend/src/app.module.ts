import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';
import { Product } from './product.entity';
import { CartItem } from './cart-item.entity';
import { Order } from './order.entity';
import { LoggerMiddleware } from './logger.middleware';
import { TimeInterceptor } from './time.interceptor';
import { ErrorFilter } from './error.filter';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DB_FILE || 'apnacart.sqlite',
      entities: [Product, CartItem, Order],
      synchronize: true, // Only for this small lab project
    }),
    TypeOrmModule.forFeature([Product, CartItem, Order]),
  ],
  controllers: [StoreController],
  providers: [
    StoreService,
    { provide: APP_INTERCEPTOR, useClass: TimeInterceptor },
    { provide: APP_FILTER, useClass: ErrorFilter },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
