import { Injectable } from '@nestjs/common';
import { DiaristaRepository } from './diaristas.repository';
import { DiaristaMapper } from './diarista.mapper';
// import { CreateDiaristaDto } from './dto/create-diarista.dto';
// import { UpdateDiaristaDto } from './dto/update-diarista.dto';
import { EnderecoService } from '../consulta-endereco/adapters/endereco-service';
import { DiaristaLocalidadesPagedResponse } from './dto/diaristas-localidades-paged-response.dto';
import { DisponibilidadeResponse } from './dto/disponibilidade-response.dto';

@Injectable()
export class DiaristasService {
  constructor(
    private diaristaRepository: DiaristaRepository,
    private diaristaMapper: DiaristaMapper,
    private enderecoService: EnderecoService,
  ) {}

  async buscarDiaristaPorCep(cep: string) {
    // const usuarios =
    //   await this.diaristaRepository.repository.buscarDiaristaPorCep('');

    const codigoIbge = await this.buscarCodigoIbegePorCep(cep);
    const pageSize = 1;

    const usuarios =
      await this.diaristaRepository.repository.buscarDiaristaPorCodigoIbge(
        codigoIbge,
        pageSize,
      );

    // return usuarios.map((usuario) =>
    //   this.diaristaMapper.toDiaristaLocalidadeResponseDto(usuario),
    // );

    const diaristas = usuarios.content.map((usuario) =>
      this.diaristaMapper.toDiaristaLocalidadeResponseDto(usuario),
    );

    return new DiaristaLocalidadesPagedResponse(
      diaristas,
      pageSize,
      usuarios.totalElementos,
    );
  }

  async verificarDisponibilidadePorCep(cep: string) {
    const codigoIbge = await this.buscarCodigoIbegePorCep(cep);
    const disponibilidade =
      await this.diaristaRepository.repository.existsByCidadesAtendidasCodigoIbge(
        codigoIbge,
      );

    return new DisponibilidadeResponse(disponibilidade);
  }

  private async buscarCodigoIbegePorCep(cep: string) {
    return (await this.enderecoService.buscarEnderecoCep(cep)).ibge;
  }
}
