import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioMapper } from './usuarios.mapper';
import { UsuarioApi } from './entities/usuario.entity';
import { UsuarioRepository } from './usuarios.repository';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { EmailJaExiste } from 'src/core/validators/usuarios/validator-email';
import { CpfJaExiste } from 'src/core/validators/usuarios/validator-cpf';
import { ValidatorPasswordConfirmation } from 'src/core/validators/usuarios/validator-password';
import { ChavePixJaExiste } from 'src/core/validators/usuarios/validator-pix';
import { ValidatorUsuarioPix } from 'src/core/validators/usuarios/validator-usuario-pix';
import { MailModule } from 'src/core/services/mail/mail.module';
import { JwtTokens } from 'src/auth/strategies/jwt-tokens';
import { TokensService } from 'src/auth/tokens/tokens.service';
import { JwtModule } from '@nestjs/jwt';
import { Token } from 'src/auth/tokens/entities/token.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([UsuarioApi, Token]),
    MailModule,
    JwtModule.register({}),
  ],
  controllers: [UsuariosController],
  providers: [
    UsuariosService,
    UsuarioMapper,
    UsuarioRepository,
    EmailJaExiste,
    CpfJaExiste,
    ChavePixJaExiste,
    ValidatorPasswordConfirmation,
    ValidatorUsuarioPix,
    JwtTokens,
    TokensService,
  ],
})
export class UsuariosModule {}
