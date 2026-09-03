import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioApi } from 'src/api/usuarios/entities/usuario.entity';
import { JwtTokens } from './strategies/jwt-tokens';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsuarioRepository } from 'src/api/usuarios/usuarios.repository';
import { TokensService } from './tokens/tokens.service';
import { Token } from './tokens/entities/token.entity';

@Module({
  imports: [
    JwtModule.register({}),
    TypeOrmModule.forFeature([UsuarioApi, Token]),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    JwtTokens,
    UsuarioRepository,
    TokensService,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
