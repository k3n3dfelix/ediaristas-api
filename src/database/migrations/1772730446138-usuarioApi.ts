import { MigrationInterface, QueryRunner } from 'typeorm';

export class usuarioApi1772730446138 implements MigrationInterface {
  name = 'usuarioApi1772730446138';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "usuario_api" ("id" SERIAL NOT NULL, "nome_completo" character varying NOT NULL, "email" character varying NOT NULL, "senha" character varying NOT NULL, "tipo_usuario" integer NOT NULL, "cpf" character varying, "nascimento" TIMESTAMP, "telefone" character varying, "reputacao" integer, "chave_pix" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "update_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone, "foto_usuario" integer, "foto_documento" integer, CONSTRAINT "UQ_453669c5a5b4d332a67ce1d42ba" UNIQUE ("email"), CONSTRAINT "UQ_8364178fb5011db989bf4a15650" UNIQUE ("cpf"), CONSTRAINT "UQ_4e0e37b7fb53321b8aec5484f3d" UNIQUE ("chave_pix"), CONSTRAINT "REL_401d8e2a36cf32c19a6a9226dc" UNIQUE ("foto_usuario"), CONSTRAINT "REL_336688b5460b598bd991358aed" UNIQUE ("foto_documento"), CONSTRAINT "PK_19b6ef4c675375fc576f5e5e91b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "usuario_api" ADD CONSTRAINT "FK_401d8e2a36cf32c19a6a9226dc9" FOREIGN KEY ("foto_usuario") REFERENCES "foto"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "usuario_api" ADD CONSTRAINT "FK_336688b5460b598bd991358aeda" FOREIGN KEY ("foto_documento") REFERENCES "foto"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "usuario_api" DROP CONSTRAINT "FK_336688b5460b598bd991358aeda"`,
    );
    await queryRunner.query(
      `ALTER TABLE "usuario_api" DROP CONSTRAINT "FK_401d8e2a36cf32c19a6a9226dc9"`,
    );
    await queryRunner.query(`DROP TABLE "usuario_api"`);
  }
}
