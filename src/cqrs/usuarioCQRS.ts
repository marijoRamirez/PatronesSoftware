import { UsuarioDao } from "src/dao/usuarioDao";
import { Injectable, BadRequestException } from "@nestjs/common";
import { RegisterDto } from "src/mvc/dto/register.dto";
import * as bcrypt from 'bcrypt';

@Injectable()



export class UsuarioCQRS {

    constructor(private usuarioDao: UsuarioDao) {}

    async insert(usuario: RegisterDto) {
        if (usuario.username.length > 30) {
            console.log('El nombre de usuario excede los 30 caracteres.');
            throw new BadRequestException('El nombre de usuario no puede tener más de 30 caracteres');
        }

        if (usuario.password.length < 6) {
            console.log('La contraseña es demasiado corta.');
            throw new BadRequestException('La contraseña debe tener al menos 6 caracteres');
        }

        const nuevoUsuario = {
            username: usuario.username,
            email: usuario.email,
            password: usuario.password
        };

        return this.usuarioDao.insert(nuevoUsuario);
    }

    async update(email: string, datosActualizados: { username?: string; password?: string }) {
        if (datosActualizados.username && datosActualizados.username.length > 30) {
            throw new BadRequestException('El nombre de usuario no puede tener más de 30 caracteres');
        }
        if (datosActualizados.password && datosActualizados.password.length < 6) {
            throw new BadRequestException('La contraseña debe tener al menos 6 caracteres');
        }
        const usuarioActualizado = {...datosActualizados};

        return this.usuarioDao.update(email, usuarioActualizado);
    }
}