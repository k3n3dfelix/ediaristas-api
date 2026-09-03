import { Controller, Post, Body, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ITokens } from './strategies/jwt-tokens.interface';
import { UsuarioAuthDto } from './dtos/usuario-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('token')
  autenticar(@Body() usuarioAuthDto: UsuarioAuthDto): Promise<ITokens> {
    return this.authService.signIn(usuarioAuthDto);
  }

  @Post('refresh')
  reautenticar(@Request() req): Promise<ITokens> {
    return this.authService.reautenticar(req);
  }

  @Post('logout')
  logout(@Request() req) {
    return this.authService.logout(req);
  }
}
