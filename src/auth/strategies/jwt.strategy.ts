import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsuarioApi } from 'src/api/usuarios/entities/usuario.entity';
import { UsuarioRepository } from 'src/api/usuarios/usuarios.repository';
import { JwtPayload } from './jwt-payload.interface';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private usuarioRepository: UsuarioRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'tw-access',
    });
  }

  async validate(payload: JwtPayload): Promise<UsuarioApi> {
    const { email } = payload;
    if (!email) {
      throw new Error('Email não encontrado no payload');
    }
    const usuario = await this.usuarioRepository.repository.findOneBy({
      email: email,
    });

    if (!usuario) {
      throw new UnauthorizedException();
    }
    return usuario;
  }
}
