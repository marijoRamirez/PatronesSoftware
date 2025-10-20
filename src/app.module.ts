// src/app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './mvc/auth.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/loginleve'),
    AuthModule,
  ],
})
export class AppModule {}