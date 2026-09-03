import { BadRequestException } from '@nestjs/common';
import { UsuarioRequestDto } from './../../../api/usuarios/dto/usuario-request.dto';
import TipoUsuario from 'src/api/usuarios/enum/tipo-usuario.enum';

export class ValidatorUsuarioPix {
  validarUsuarioPix(usuarioDto: UsuarioRequestDto) {
    if (usuarioDto.tipoUsuario === TipoUsuario.DIARISTA) {
      if (!usuarioDto.chavePix) {
        throw new BadRequestException(
          'Usuário do tipo diarista deve possuir uma chave Pix.',
        );
      }
      return usuarioDto.chavePix;
    }
    return null;
  }
}
