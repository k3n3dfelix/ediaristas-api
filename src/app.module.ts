import { CidadesAtendidasModule } from './api/cidades-atendidas/cidades-atendidas.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmConfigService } from './database/typeorm-config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './api/usuarios/usuarios.module';
import { DiaristasModule } from './api/diaristas/diaristas.module';
import { EnderecoModule } from './api/consulta-endereco/endereco.module';
import { ServicosModule } from './api/servicos/servicos.module';
import { ApiController } from './api/api.controller';
import { HateosIndex } from './core/hateoas/hateoas.index';
import { UrlGeneratorModule } from 'nestjs-url-generator';
import { AuthModule } from './auth/auth.module';
import { MeModule } from './api/me/me.module';
import { TokensModule } from './auth/tokens/tokens.module';
import { DiariasModule } from './api/diarias/diarias.module';
import { PagamentosModule } from './api/pagamentos/pagamentos.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({ useClass: TypeOrmConfigService }),
    UsuariosModule,
    CidadesAtendidasModule,
    DiaristasModule,
    EnderecoModule,
    ServicosModule,
    UrlGeneratorModule.forRoot({
      appUrl: 'http://localhost:3000',
    }),
    AuthModule,
    MeModule,
    TokensModule,
    DiariasModule,
    PagamentosModule,
  ],
  controllers: [AppController, ApiController],
  providers: [AppService, HateosIndex],
})
export class AppModule {}
