// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { Usuario, UsuarioDocument } from './usuario.schema';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(Usuario.name) private usuarioModel: Model<UsuarioDocument>,
        private jwtService: JwtService,
    ) {}

    async signIn(loginDto: LoginDto): Promise<{ access_token: string }> {
        const user = await this.usuarioModel.findOne({ email: loginDto.email }).exec();
        if (!user || user.password !== loginDto.password) {
        throw new UnauthorizedException('Usuario o contraseña incorrectos');
        }
        const payload = { sub: user._id, email: user.email };
        return {
        access_token: await this.jwtService.signAsync(payload),
        };
    }

    create(data: Partial<Usuario>): Promise<Usuario> {
        const usuario = new this.usuarioModel(data);
        return usuario.save();
    }


}