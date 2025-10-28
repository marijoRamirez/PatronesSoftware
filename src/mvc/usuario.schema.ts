// src/auth/usuario.schema.ts - CORREGIDO

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UsuarioDocument = HydratedDocument<Usuario>;

@Schema()
export class Usuario {

    _id: string;

    @Prop({ required: true })
    username: string;
    
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);