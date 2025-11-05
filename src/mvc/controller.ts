import { Body, Controller, Post, HttpCode, HttpStatus, Put, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Usuario } from './usuario.schema';
import { UsuarioDao } from 'src/dao/usuarioDao';
import { Get } from '@nestjs/common';
import { Param } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UsuarioCQRS } from 'src/cqrs/usuarioCQRS';
import { UsrPublicoExternoViewModel } from 'src/viewmodel/UsrPublicoExternoViewModel';
import { UsrInsertExternoViewModel } from 'src/viewmodel/UsrInsertExternoViewModel';
import { ApiExternaService } from 'src/apiservice/ApiExternaService';

@Controller('auth')
export class AuthController {
    constructor(
        private usuarioCQRS: UsuarioCQRS,
        private authService: AuthService,
        private usuarioDao: UsuarioDao,
        private apiExternaService: ApiExternaService
    ) { }


    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() loginDto: LoginDto) {
        return this.authService.signIn(loginDto);
    }


    @Post('insert')
    async insert(@Body() registerDto: RegisterDto) {
        const usuarioLocalCreado = await this.usuarioCQRS.insert(registerDto);
        try {
            await this.apiExternaService.InsertCategoria(registerDto);
        } catch (error) {
            console.error('Error al insertar en la API externa:', error);
        }
        return usuarioLocalCreado;
    }


    @Post('insertExterno')
    async insertExterno(@Body() insertViewModel: UsrInsertExternoViewModel) {

        const datos = {
            username: insertViewModel.Usr,
            password: insertViewModel.Pss,
            email: insertViewModel.Usr + '@externo.com'
        };

        return this.usuarioCQRS.insert(datos);
    }


    @Get('getUsuariosPublico')
    async getUsuariosPublico(): Promise<UsrPublicoExternoViewModel[]> {
        const usuarios = await this.usuarioDao.getUsuarios();

        const viewmodels = usuarios.map(usuario => {
            const viewmodel = new UsrPublicoExternoViewModel();
            viewmodel.Identificador = usuario._id.toString();
            viewmodel.Usr = usuario.username;

            return viewmodel;
        });

        return viewmodels;
    }

    @Get('getUsuarios')
    async getUsuarios() {
        const usuariosLocales = await this.usuarioDao.getUsuarios();
        const datosExternos = await this.apiExternaService.GetCategorias();
        return {
            locales: usuariosLocales,
            externos: datosExternos
        };
    }
    
    @Get('getByEmail/:email')
    async getByEmail(@Param('email') email: string) {
        return this.usuarioDao.getByEmail(email);
    }

    @Put('update/:email')
    async update(@Param('email') email: string, @Body() datosActualizados: any) {
        return this.usuarioCQRS.update(email, datosActualizados);
    }


}