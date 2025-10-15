import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Usuario, UsuarioSchema } from './usuario.schema';
import { UsuarioDao } from 'src/dao/usuarioDao';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Usuario.name, schema: UsuarioSchema }]),
        JwtModule.register({
        global: true,
        secret: 'este_es_un_secreto_temporal', // Cambia esto
        signOptions: { expiresIn: '60m' },
        }),
    ],
    providers: [AuthService, UsuarioDao],
    controllers: [AuthController],
})
export class AuthModule {}