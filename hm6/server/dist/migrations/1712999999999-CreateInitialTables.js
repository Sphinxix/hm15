"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateInitialTables1712999999999 = void 0;
class CreateInitialTables1712999999999 {
    constructor() {
        this.name = 'CreateInitialTables1712999999999';
    }
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL PRIMARY KEY,
        "email" character varying NOT NULL,
        "password" character varying NOT NULL
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "posts" (
        "id" SERIAL PRIMARY KEY,
        "title" character varying(50) NOT NULL,
        "text" character varying(256) NOT NULL,
        "genre" character varying NOT NULL DEFAULT 'Other',
        "isPrivate" boolean NOT NULL DEFAULT false,
        "create_date" TIMESTAMP NOT NULL DEFAULT now(),
        "authorId" integer NOT NULL
      )
    `);
        await queryRunner.query(`
      ALTER TABLE "posts"
      ADD CONSTRAINT "FK_posts_author"
      FOREIGN KEY ("authorId") REFERENCES "users"("id")
      ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`
      ALTER TABLE "posts" DROP CONSTRAINT IF EXISTS "FK_posts_author"
    `);
        await queryRunner.query(`DROP TABLE IF EXISTS "posts"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
    }
}
exports.CreateInitialTables1712999999999 = CreateInitialTables1712999999999;
