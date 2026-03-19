import { MigrationInterface, QueryRunner } from 'typeorm';

export class fotos1772649913712 implements MigrationInterface {
  name = 'fotos1772649913712';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "foto" ("id" SERIAL NOT NULL, "file_name" character varying NOT NULL, "content_length" integer NOT NULL, "content_type" character varying NOT NULL, "url" character varying NOT NULL, CONSTRAINT "UQ_135b0623c99bc0465eaeaa81a27" UNIQUE ("file_name"), CONSTRAINT "PK_2496ab6b734626c5adcd6c0a37f" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "foto"`);
  }
}
