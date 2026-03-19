import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { none: string } {
    return { none: 'Kened!' };
  }
}
