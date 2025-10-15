import { Injectable } from "@nestjs/common";
import { Usuario } from "src/auth/usuario.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { RegisterDto } from "src/auth/dto/register.dto";

@Injectable()
export class UsuarioDao{

    constructor(
        @InjectModel(Usuario.name) 
        private readonly usuarioModel: Model<Usuario>
    ){}

    async getUsuarios(): Promise<Usuario[]> {
        return this.usuarioModel.find().exec();
    }

    async getById(id: string): Promise<Usuario | null> {
        return this.usuarioModel.findById(id).exec();
    }

    async getByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioModel.findOne({ email: email }).exec();
    }

    async update(id: string, usuario: Usuario): Promise<Usuario | null> {
        return this.usuarioModel.findByIdAndUpdate(id, usuario, { new: true }).exec();
    }


    async insert(usuarioDto: RegisterDto): Promise<Usuario> {
    const nuevoUsuario = new this.usuarioModel(usuarioDto);
    return nuevoUsuario.save();
}
}
