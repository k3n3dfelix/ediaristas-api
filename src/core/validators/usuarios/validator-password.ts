import { BadRequestException } from '@nestjs/common';

export class ValidatorPasswordConfirmation {
  validarConfirmacaoSenha(
    password: string,
    passwordConfirmation: string,
  ): boolean {
    if (password !== passwordConfirmation) {
      throw new BadRequestException(
        'A confirmação da senha não corresponde à senha fornecida.',
      );
    }
    return true;
  }
}
