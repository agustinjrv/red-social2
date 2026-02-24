import type { Meta, StoryObj } from '@storybook/angular';
import { PostCardComponent } from './post-card.component';
import { Post } from 'src/app/interfaces/post';
import { getInitialMockPosts } from 'src/app/core/mocks/posts';

const mockPost: Post = getInitialMockPosts()[0];

const meta: Meta<PostCardComponent> = {
  title: 'Organisms/PostCard',
  component: PostCardComponent,
  tags: ['autodocs'],
  argTypes: {
    toggleLikeEvent: { action: 'toggleLikeEvent' },
    addCommentEvent: { action: 'addCommentEvent' },
  },
};

export default meta;

type Story = StoryObj<PostCardComponent>;

export const WithImage: Story = {
  args: {
    post: {
      ...mockPost,
      image:
        'https://www.mundopsicologos.com/site/article/62173/52366/13-habitos-que-te-ayudaran-a-ser-una-persona-mas-feliz-0_ai1.jpg',
    },
  },
};

export const NotLiked: Story = {
  args: {
    post: mockPost,
  },
};

export const Liked: Story = {
  args: {
    post: {
      ...mockPost,
      likedFromCurrentUser: true,
    },
  },
};
