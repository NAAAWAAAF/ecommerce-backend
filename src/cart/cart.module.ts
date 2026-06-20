import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { redisStore } from 'cache-manager-redis-yet';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
@Module({
  imports: [
    CacheModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({ store: redisStore, host: configService.get('REDIS_HOST'), port: parseInt(configService.get('REDIS_PORT')), ttl: 3600000 }),
      inject: [ConfigService],
    }),
  ],
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule {}
