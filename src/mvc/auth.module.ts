import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './controller';
import { Usuario, UsuarioSchema } from './usuario.schema';
import { UsuarioDao } from 'src/dao/usuarioDao';
import { UsuarioCQRS } from 'src/cqrs/usuarioCQRS';
import { ApiExternaService } from 'src/apiservice/ApiExternaService';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [
        HttpModule,
        MongooseModule.forFeature([{ name: Usuario.name, schema: UsuarioSchema }]),
        JwtModule.register({
        global: true,
        secret: 'este_es_un_secreto_temporal',
        signOptions: { expiresIn: '60m' },
        }),
    ],
    providers: [AuthService, UsuarioDao, UsuarioCQRS, ApiExternaService],
    controllers: [AuthController],
})
export class AuthModule {}