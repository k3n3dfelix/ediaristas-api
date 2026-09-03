import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt-payload.interface';
import { ITokens } from './jwt-tokens.interface';
import {
  HttpStatus,
  Injectable,
  UnauthorizedException,
  HttpException,
} from '@nestjs/common';
import { Request } from 'express';
import { UsuarioRepository } from 'src/api/usuarios/usuarios.repository';
import { TokensService } from '../tokens/tokens.service';
@Injectable()
export class JwtTokens {
  constructor(
    private jwtService: JwtService,
    private usuarioRepository: UsuarioRepository,
    private tokenService: TokensService,
  ) {}

  async gerarTokens(payload: JwtPayload): Promise<ITokens> {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: 'tw-access',
        expiresIn: '12h',
      }),
      this.jwtService.signAsync(payload, {
        secret: 'tw-refresh',
        expiresIn: '24h',
      }),
    ]);
    return { access: accessToken, refresh: refreshToken };
  }

  async verificarRefreshToken(req: Request) {
    const refreshToken = req.body.refresh;

    const email = this.jwtService.decode(refreshToken)['email'];
    const usuario = await this.usuarioRepository.repository.findOneBy({
      email: email,
    });

    if (!usuario) {
      throw new UnauthorizedException();
    }

    const tokenExists = await this.tokenService.findOne(refreshToken);

    if (!tokenExists) {
      await this.tokenService.create(refreshToken);
    } else {
      throw new UnauthorizedException('Token invalido');
    }

    try {
      this.jwtService.verify(refreshToken, {
        secret: 'tw-refresh',
      });
      return email;
    } catch (err) {
      if (err.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Assinatura Inválida');
      }
      if (err.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token Expirado');
      }
      throw new UnauthorizedException(err.name);
    }
  }

  async desativarToken(refreshToken: string) {
    const tokenExists = await this.tokenService.findOne(refreshToken);

    if (!tokenExists) {
      await this.tokenService.create(refreshToken);
      throw new HttpException('Reset Content', HttpStatus.RESET_CONTENT);
    } else {
      throw new UnauthorizedException('Token invalido');
    }
  }
}
