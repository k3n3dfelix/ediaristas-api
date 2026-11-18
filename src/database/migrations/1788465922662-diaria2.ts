import { MigrationInterface, QueryRunner } from "typeorm";

export class diaria21788465922662 implements MigrationInterface {
    name = 'diaria21788465922662'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "diaria" ALTER COLUMN "complemento" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "diaria" ALTER COLUMN "complemento" SET NOT NULL`);
    }

}
