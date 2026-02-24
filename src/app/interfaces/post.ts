import { User } from './user';
import { Comment } from './comment';

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likes: string[];
  likedFromCurrentUser?: boolean;
  comments: Comment[];
  createdAt: Date;
}
