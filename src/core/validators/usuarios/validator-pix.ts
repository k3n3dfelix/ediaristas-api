import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { UsuarioRepository } from 'src/api/usuarios/usuarios.repository';

@ValidatorConstraint({ name: 'ChavePixJaExiste', async: true })
@Injectable()
export class ChavePixJaExiste implements ValidatorConstraintInterface {
  constructor(private usuarioRepository: UsuarioRepository) {}

  async validate(chavePix: string): Promise<boolean> {
    if (chavePix === '' || null) {
      return true;
    }

    const existePix = await this.usuarioRepository.repository.findOneBy({
      chavePix: chavePix,
    });

    if (existePix) {
      return false;
    }
    return true;
  }

  defaultMessage(): string {
    return 'A chave Pix fornecida já está em uso.';
  }
}
