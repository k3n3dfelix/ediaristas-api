import { Injectable } from '@nestjs/common';
import { ValidationArguments, ValidatorConstraint } from 'class-validator';

@ValidatorConstraint({ name: 'dataAtendimentoInicio', async: true })
@Injectable()
export class DataAtendimentoInicio {
  validate(dataAtendimento: Date, horaInicio: ValidationArguments): boolean {
    const horaDataAtendimento = new Date(dataAtendimento).getHours();
    return horaDataAtendimento >= horaInicio.constraints[0] ? true : false;
  }
  defaukltMessage(horaInicio: ValidationArguments): string {
    return (
      'Diária deve iniciar a patir das ' + horaInicio.constraints[0] + 'AM'
    );
  }
}
