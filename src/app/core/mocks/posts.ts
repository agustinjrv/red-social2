import { Post } from 'src/app/interfaces/post';

export function getInitialMockPosts(): Post[] {
  return [
    {
      id: crypto.randomUUID(),
      author: {
        id: '1',
        email: 'admin@test.com',
        name: 'Admin',
      },
      content: 'Este es un post mockeado!!🤓',
      likes: ['2', '3'],
      comments: [
        {
          id: crypto.randomUUID(),
          postId: '1',
          author: {
            id: '2',
            email: 'user@test.com',
            name: 'Usuario1',
          },
          content: '¡Excelente proyecto!',
          createdAt: new Date(),
        },
      ],
      createdAt: new Date(),
    },
    {
      id: crypto.randomUUID(),
      author: {
        id: '1',
        email: 'user2@test.com',
        name: 'Usuario2',
      },
      content: 'Alta pagina!!🤓',
      likes: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
      comments: [
        {
          id: crypto.randomUUID(),
          postId: '1',
          author: {
            id: '2',
            email: 'user@test.com',
            name: 'Usuario1',
          },
          content: '¡asi es!',
          createdAt: new Date(),
        },
      ],
      createdAt: new Date(),
    },
  ];
}
