import { Body, Controller, Post, HttpCode, HttpStatus, Put } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Usuario } from './usuario.schema';
import { UsuarioDao } from 'src/dao/usuarioDao';
import { Get } from '@nestjs/common';
import { Param } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import {UsuarioCQRS} from 'src/cqrs/usuarioCQRS';

@Controller('auth')
export class AuthController {
    constructor(
        private usuarioCQRS: UsuarioCQRS,
        private authService: AuthService,
        private usuarioDao: UsuarioDao,
    ) {}
    

    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() loginDto: LoginDto) {
        return this.authService.signIn(loginDto);
    }

    
    @Post('insert')
    async insert(@Body() registerDto: RegisterDto) {
        return this.usuarioCQRS.insert(registerDto);
    }


    @Get('getUsuarios')
        async getUsuarios(){
            return this.usuarioDao.getUsuarios();
    }
    
    @Get('getById/:id')
        async getById(@Param('id') id: string){
            return this.usuarioDao.getById(id);
    }

    @Get('getByEmail/:email')
        async getByEmail(@Param('email') email: string){
            return this.usuarioDao.getByEmail(email);
    }

    @Put('update/:email')
        async update(@Param('email') email: string, @Body() datosActualizados:any){
            return this.usuarioCQRS.update(email, datosActualizados);
    }

}