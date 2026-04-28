import { Controller, Get, Query } from '@nestjs/common';
import { DiaristasService } from './diaristas.service';
// import { CreateDiaristaDto } from './dto/create-diarista.dto';
// import { UpdateDiaristaDto } from './dto/update-diarista.dto';

@Controller('api/diaristas')
export class DiaristasController {
  constructor(private readonly diaristasService: DiaristasService) {}

  @Get('/localidades')
  async buscarPorCep(@Query('cep') cep: string) {
    return this.diaristasService.buscarDiaristaPorCep(cep);
  }

  @Get('/disponibilidade')
  async verificarDisponibilidadePorCep(@Query('cep') cep: string) {
    return this.diaristasService.verificarDisponibilidadePorCep(cep);
  }
}
