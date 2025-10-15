import { Body, Controller, Post, HttpCode, HttpStatus, Put } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Usuario } from './usuario.schema';
import { UsuarioDao } from 'src/dao/usuarioDao';
import { Get } from '@nestjs/common';
import { Param } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
    constructor(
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
        console.log('DATOS RECIBIDOS EN EL CONTROLADOR:', registerDto);

        if (!registerDto || Object.keys(registerDto).length === 0) {
            console.error('¡ERROR! El DTO llegó vacío al controlador.');
        }

        return this.usuarioDao.insert(registerDto);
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

    @Put('update/:id')
        async update(@Param('id') id: string, @Body() usuario: Usuario){
            return this.usuarioDao.update(id, usuario);
    }

}