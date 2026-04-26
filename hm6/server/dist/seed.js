"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const faker_1 = require("@faker-js/faker");
const data_source_1 = require("./database/data-source");
const User_1 = require("./entities/User");
const Newspost_1 = require("./entities/Newspost");
const hash_1 = require("./utils/hash");
async function seed() {
    await data_source_1.AppDataSource.initialize();
    const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
    const postRepository = data_source_1.AppDataSource.getRepository(Newspost_1.Newspost);
    let user = await userRepository.findOne({
        where: { email: 'seeduser@test.com' },
    });
    if (!user) {
        user = userRepository.create({
            email: 'seeduser@test.com',
            password: (0, hash_1.hashPassword)('qwe123'),
        });
        await userRepository.save(user);
    }
    const existingPostsCount = await postRepository.count();
    if (existingPostsCount < 20) {
        const postsToCreate = 20 - existingPostsCount;
        const posts = Array.from({ length: postsToCreate }).map(() => postRepository.create({
            header: faker_1.faker.lorem.words({ min: 2, max: 6 }).slice(0, 50),
            text: faker_1.faker.lorem.sentences(2).slice(0, 256),
            genre: faker_1.faker.helpers.arrayElement(['Politic', 'Business', 'Sport', 'Other']),
            isPrivate: faker_1.faker.datatype.boolean(),
            author: user,
        }));
        await postRepository.save(posts);
    }
    console.log('Seed completed');
    await data_source_1.AppDataSource.destroy();
}
seed().catch((error) => {
    console.error('Seed failed:', error);
});
