import { MigrationInterface, QueryRunner } from "typeorm";

export class diaria1788461676563 implements MigrationInterface {
    name = 'diaria1788461676563'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "diaria" ("id" SERIAL NOT NULL, "data_atendimento" TIMESTAMP NOT NULL, "tempo_atendimento" integer NOT NULL, "status" integer NOT NULL, "preco" integer NOT NULL, "valor_comissao" integer NOT NULL, "logradouro" character varying NOT NULL, "numero" integer NOT NULL, "bairro" character varying NOT NULL, "complemento" character varying NOT NULL, "cidade" character varying NOT NULL, "estado" character varying NOT NULL, "cep" character varying NOT NULL, "codigo_ibge" character varying NOT NULL, "quantidade_quartos" integer NOT NULL, "quantidade_salas" integer NOT NULL, "quantidade_banheiros" integer NOT NULL, "quantidade_cozinhas" integer NOT NULL, "quantidade_quintais" integer NOT NULL, "quantidade_outros" integer NOT NULL, "observacoes" character varying, "motivo_cancelamento" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "cliente_id" integer NOT NULL, "diarista_id" integer, "servico_id" integer NOT NULL, CONSTRAINT "PK_ef5fdea83208ae56faf329b9094" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "diaria_candidato" ("diaria_id" integer NOT NULL, "usuario_api_id" integer NOT NULL, CONSTRAINT "PK_9ebdddbc493395a25fd98f177cf" PRIMARY KEY ("diaria_id", "usuario_api_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_fd9247286d049934078c05d91a" ON "diaria_candidato" ("diaria_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_40b864ea45b69ec02acd5c152e" ON "diaria_candidato" ("usuario_api_id") `);
        await queryRunner.query(`ALTER TABLE "diaria" ADD CONSTRAINT "FK_c56ef36204dc70df6bd89952fcd" FOREIGN KEY ("cliente_id") REFERENCES "usuario_api"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "diaria" ADD CONSTRAINT "FK_c6be57059c27ed5e34f66fc6da6" FOREIGN KEY ("diarista_id") REFERENCES "usuario_api"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "diaria" ADD CONSTRAINT "FK_5e1094dcfc8b8eff8ed9602bdb2" FOREIGN KEY ("servico_id") REFERENCES "servico"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "diaria_candidato" ADD CONSTRAINT "FK_fd9247286d049934078c05d91af" FOREIGN KEY ("diaria_id") REFERENCES "diaria"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "diaria_candidato" ADD CONSTRAINT "FK_40b864ea45b69ec02acd5c152e5" FOREIGN KEY ("usuario_api_id") REFERENCES "usuario_api"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "diaria_candidato" DROP CONSTRAINT "FK_40b864ea45b69ec02acd5c152e5"`);
        await queryRunner.query(`ALTER TABLE "diaria_candidato" DROP CONSTRAINT "FK_fd9247286d049934078c05d91af"`);
        await queryRunner.query(`ALTER TABLE "diaria" DROP CONSTRAINT "FK_5e1094dcfc8b8eff8ed9602bdb2"`);
        await queryRunner.query(`ALTER TABLE "diaria" DROP CONSTRAINT "FK_c6be57059c27ed5e34f66fc6da6"`);
        await queryRunner.query(`ALTER TABLE "diaria" DROP CONSTRAINT "FK_c56ef36204dc70df6bd89952fcd"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_40b864ea45b69ec02acd5c152e"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fd9247286d049934078c05d91a"`);
        await queryRunner.query(`DROP TABLE "diaria_candidato"`);
        await queryRunner.query(`DROP TABLE "diaria"`);
    }

}
