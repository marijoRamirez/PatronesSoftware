import { Injectable } from "@nestjs/common";
import { Usuario } from "src/mvc/usuario.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { RegisterDto } from "src/mvc/dto/register.dto";

@Injectable()
export class UsuarioDao{

    constructor(
        @InjectModel(Usuario.name) 
        private readonly usuarioModel: Model<Usuario>
    ){}
    
    async getUsuarios(): Promise<Usuario[]> {
        return this.usuarioModel.find().lean().exec();
    }

    async getById(id: string): Promise<Usuario | null> {
        return this.usuarioModel.findById(id).exec();
    }

    async getByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioModel.findOne({ email: email }).exec();
    }

    async update(email: string, updateData): Promise<Usuario | null> {
        return this.usuarioModel.findOneAndUpdate({ email: email }, updateData, { new: true }).exec();
    }


    async insert(usuarioDto: RegisterDto): Promise<Usuario> {
    const nuevoUsuario = new this.usuarioModel(usuarioDto);
    return nuevoUsuario.save();
}
}