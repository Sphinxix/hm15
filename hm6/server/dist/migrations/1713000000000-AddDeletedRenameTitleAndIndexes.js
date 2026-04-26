"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddDeletedRenameTitleAndIndexes1713000000000 = void 0;
class AddDeletedRenameTitleAndIndexes1713000000000 {
    constructor() {
        this.name = 'AddDeletedRenameTitleAndIndexes1713000000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "deleted" boolean NOT NULL DEFAULT false
    `);
        await queryRunner.query(`
      ALTER TABLE "posts"
      ADD COLUMN IF NOT EXISTS "deleted" boolean NOT NULL DEFAULT false
    `);
        await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_name = 'posts' AND column_name = 'title'
        ) THEN
          ALTER TABLE "posts" RENAME COLUMN "title" TO "header";
        END IF;
      END
      $$;
    `);
        await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_users_email" ON "users" ("email")
    `);
        await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_posts_header" ON "posts" ("header")
    `);
        await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_posts_deleted" ON "posts" ("deleted")
    `);
        await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_users_deleted" ON "users" ("deleted")
    `);
        await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_posts_authorId" ON "posts" ("authorId")
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_posts_authorId"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_users_deleted"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_posts_deleted"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_posts_header"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_users_email"`);
        await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_name = 'posts' AND column_name = 'header'
        ) THEN
          ALTER TABLE "posts" RENAME COLUMN "header" TO "title";
        END IF;
      END
      $$;
    `);
        await queryRunner.query(`ALTER TABLE "posts" DROP COLUMN IF EXISTS "deleted"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN IF EXISTS "deleted"`);
    }
}
exports.AddDeletedRenameTitleAndIndexes1713000000000 = AddDeletedRenameTitleAndIndexes1713000000000;
