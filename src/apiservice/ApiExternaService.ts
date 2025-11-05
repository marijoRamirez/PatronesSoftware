import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { CategoriaExternaDto } from '../mvc/dto/clienteexterno.dto'; 
import { RegisterDto } from '../mvc/dto/register.dto';
import { CreateCategoriaDto } from '../mvc/dto/createcategoria.dto';


@Injectable()
export class ApiExternaService {
    
    private readonly apiUrl = 'http://localhost:8080/zarape/api';

    constructor(private readonly httpService: HttpService) { }
    async GetCategorias(): Promise<CategoriaExternaDto[]> {
        
        const url = `${this.apiUrl}/categoria/getAllCategorias`; 
        try {
            const response = await firstValueFrom(
                this.httpService.get<CategoriaExternaDto[]>(url)
            );
            return response.data;
        } catch (error) {
            return []; 
        }
    }

    async InsertCategoria(registerDto: RegisterDto): Promise<any> {
        
        const url = `${this.apiUrl}/categoria/insert`;
        const categoriaDto: CreateCategoriaDto = {
            idCategoria: 0, 
            descripcion: registerDto.username,
            tipo: "Usuario de NestJS", 
            activo: 1
        };

        try {
            const response = await firstValueFrom(
                this.httpService.post(url, categoriaDto),
            );
            return response.data;
        } catch (error) {
            throw new Error(`Fallo el registro en la API Java: ${error.message}`);
        }
    }
}