import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioRepository } from 'src/api/usuarios/usuarios.repository';
import { JwtTokens } from './strategies/jwt-tokens';
import { UsuarioAuthDto } from './dtos/usuario-auth.dto';
import { ITokens } from './strategies/jwt-tokens.interface';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from './strategies/jwt-payload.interface';
import { Request } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private usuarioRepository: UsuarioRepository,
    private jwtTokens: JwtTokens,
  ) {}

  async signIn(usuarioAuthDto: UsuarioAuthDto): Promise<ITokens> {
    const { email, password } = usuarioAuthDto;
    const usuario = await this.usuarioRepository.repository.findOneBy({
      email: email,
    });

    if (usuario && (await bcrypt.compare(password, usuario.senha))) {
      const payload: JwtPayload = { email };
      return await this.jwtTokens.gerarTokens(payload);
    } else {
      throw new UnauthorizedException('Usuario ou senha inválidos');
    }
  }

  async reautenticar(req: Request): Promise<ITokens> {
    const email = await this.jwtTokens.verificarRefreshToken(req);
    const payload: JwtPayload = { email };
    return await this.jwtTokens.gerarTokens(payload);
  }

  async logout(req: Request) {
    const refreshToken = req.body.refresh;
    await this.jwtTokens.desativarToken(refreshToken);
  }
}
