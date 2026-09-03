import { Injectable } from '@nestjs/common';
import { UsuarioRequestDto } from './dto/usuario-request.dto';
// import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuarioRepository } from './usuarios.repository';
import { UsuarioMapper } from './usuarios.mapper';
import { ValidatorPasswordConfirmation } from 'src/core/validators/usuarios/validator-password';
import { ValidatorUsuarioPix } from 'src/core/validators/usuarios/validator-usuario-pix';
// import { Request } from 'express';
// import { FotosService } from '../fotos/fotos.service';
import { MailService } from 'src/core/services/mail/mail.service';
import { JwtTokens } from 'src/auth/strategies/jwt-tokens';
import { JwtPayload } from 'src/auth/strategies/jwt-payload.interface';

@Injectable()
export class UsuariosService {
  constructor(
    private usuarioRepository: UsuarioRepository,
    private usuarioMapper: UsuarioMapper,
    private usuarioValidator: ValidatorPasswordConfirmation,
    private validatorPix: ValidatorUsuarioPix,
    //private foto: FotosService,
    private mailService: MailService,
    private jwtTokens: JwtTokens,
  ) {}

  async cadastrar(
    usuarioRequestDto: UsuarioRequestDto,
    // file: Express.Multer.File,
    // req: Request,
  ) {
    this.usuarioValidator.validarConfirmacaoSenha(
      usuarioRequestDto.password,
      usuarioRequestDto.passwordConfirmation,
    );
    usuarioRequestDto.chavePix =
      this.validatorPix.validarUsuarioPix(usuarioRequestDto);

    this.validatorPix.validarUsuarioPix(usuarioRequestDto);

    //const foto = await this.foto.salvar(file, req);
    const usuarioParaCadastrar =
      this.usuarioMapper.toUsuarioRequestDto(usuarioRequestDto);

    // usuarioParaCadastrar.senha = await usuarioParaCadastrar.setPassword(
    //   usuarioRequestDto.password,
    // );

    const usuarioCadastrado = await this.usuarioRepository.repository.save(
      usuarioParaCadastrar,
    );

    // await this.mailService.enviarEmailDeConfirmacao(usuarioCadastrado);
    const usuarioCadastroDto =
      this.usuarioMapper.toUsuarioCadastroResponseDto(usuarioCadastrado);

    const { email } = usuarioCadastrado;
    const payload: JwtPayload = { email };
    usuarioCadastroDto.token = await this.jwtTokens.gerarTokens(payload);
    return usuarioCadastroDto;
  }
}
