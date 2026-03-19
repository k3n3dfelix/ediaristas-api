import { MigrationInterface, QueryRunner } from "typeorm";

export class cidadesAtendidas1772731257758 implements MigrationInterface {
    name = 'cidadesAtendidas1772731257758'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cidades_atendidas" ("id" SERIAL NOT NULL, "codigo_ibge" character varying NOT NULL, "cidade" character varying NOT NULL, "estado" character varying NOT NULL, CONSTRAINT "PK_c96f5bf3c1fe916dc247bde2871" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "cidades_atendidas_usuarios" ("usuario_api_id" integer NOT NULL, "cidades_atendidas_id" integer NOT NULL, CONSTRAINT "PK_4a384c52ffbde1a9d507621c9d0" PRIMARY KEY ("usuario_api_id", "cidades_atendidas_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_92ec02c2726dc30411ac8ccd3e" ON "cidades_atendidas_usuarios" ("usuario_api_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_acb5beafbb5aa391950021f149" ON "cidades_atendidas_usuarios" ("cidades_atendidas_id") `);
        await queryRunner.query(`ALTER TABLE "cidades_atendidas_usuarios" ADD CONSTRAINT "FK_92ec02c2726dc30411ac8ccd3e4" FOREIGN KEY ("usuario_api_id") REFERENCES "usuario_api"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "cidades_atendidas_usuarios" ADD CONSTRAINT "FK_acb5beafbb5aa391950021f1499" FOREIGN KEY ("cidades_atendidas_id") REFERENCES "cidades_atendidas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cidades_atendidas_usuarios" DROP CONSTRAINT "FK_acb5beafbb5aa391950021f1499"`);
        await queryRunner.query(`ALTER TABLE "cidades_atendidas_usuarios" DROP CONSTRAINT "FK_92ec02c2726dc30411ac8ccd3e4"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_acb5beafbb5aa391950021f149"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_92ec02c2726dc30411ac8ccd3e"`);
        await queryRunner.query(`DROP TABLE "cidades_atendidas_usuarios"`);
        await queryRunner.query(`DROP TABLE "cidades_atendidas"`);
    }

}
