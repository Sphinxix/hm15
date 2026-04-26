import 'reflect-metadata';
import { faker } from '@faker-js/faker';
import { AppDataSource } from './database/data-source';
import { User } from './entities/User';
import { Newspost } from './entities/Newspost';
import { hashPassword } from './utils/hash';

async function seed() {
  await AppDataSource.initialize();

  const userRepository = AppDataSource.getRepository(User);
  const postRepository = AppDataSource.getRepository(Newspost);

  let user = await userRepository.findOne({
    where: { email: 'seeduser@test.com' },
  });

  if (!user) {
    user = userRepository.create({
      email: 'seeduser@test.com',
      password: hashPassword('qwe123'),
    });

    await userRepository.save(user);
  }

  const existingPostsCount = await postRepository.count();

  if (existingPostsCount < 20) {
    const postsToCreate = 20 - existingPostsCount;

    const posts = Array.from({ length: postsToCreate }).map(() =>
      postRepository.create({
        header: faker.lorem.words({ min: 2, max: 6 }).slice(0, 50),
        text: faker.lorem.sentences(2).slice(0, 256),
        genre: faker.helpers.arrayElement(['Politic', 'Business', 'Sport', 'Other']),
        isPrivate: faker.datatype.boolean(),
        author: user!,
      }),
    );

    await postRepository.save(posts);
  }

  console.log('Seed completed');
  await AppDataSource.destroy();
}

seed().catch((error) => {
  console.error('Seed failed:', error);
});