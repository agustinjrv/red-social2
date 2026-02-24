import {
  Injectable,
  signal,
  computed,
  effect,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Post } from '../interfaces/post';
import { Comment } from '../interfaces/comment';
import { AuthStore } from './auth.store';
import { getInitialMockPosts } from '../core/mocks/posts';
import { environment } from 'src/enviroment/enviroment';

@Injectable({
  providedIn: 'root',
})
export class PostStore {
  public authStore = inject(AuthStore);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private _posts = signal<Post[]>([]);

  posts = computed(() => this._posts());

  constructor() {
    if (this.isBrowser) {
      this.loadFromStorage();

      effect(() => {
        const currentPosts = this._posts();
        localStorage.setItem(
          environment.POSTS_KEY,
          JSON.stringify(currentPosts),
        );
      });
    }
  }

  private loadFromStorage() {
    const stored = localStorage.getItem(environment.POSTS_KEY);
    if (stored) {
      const parsed: Post[] = JSON.parse(stored);

      // Rehidratar fechas correctamente
      const data = this.parsedPost(parsed);
      this._posts.set(data);
    } else {
      // Si no hay nada guardado, cargar mock inicial
      const mockPosts = getInitialMockPosts();
      this._posts.set(mockPosts);
    }
  }

  createPost(newPost: Post) {
    this._posts.update((posts) => [newPost, ...posts]);
  }

  addComment(newComment: Comment) {
    this._posts.update((posts) =>
      posts.map((post) =>
        post.id === newComment.postId
          ? {
              ...post,
              comments: [...post.comments, newComment],
            }
          : post,
      ),
    );
  }

  private hasLiked(post: Post) {
    if (!this.authStore.user()) return false;

    const userId = this.authStore.user()?.id;
    return post.likes.includes(userId ?? '');
  }

  private parsedPost(posts: Post[]) {
    return posts.map((post) => ({
      ...post,
      createdAt: new Date(post.createdAt),
      comments: post.comments.map((comment) => ({
        ...comment,
        createdAt: new Date(comment.createdAt),
        likedFromCurrentUser: this.hasLiked(post),
      })),
    }));
  }

  toggleLike(postId: string, userId: string) {
    this._posts.update((posts) =>
      posts.map((post) => {
        if (post.id !== postId) return post;

        const hasLiked = post.likes.includes(userId);

        return {
          ...post,
          likes: hasLiked
            ? post.likes.filter((id) => id !== userId)
            : [...post.likes, userId],
          likedFromCurrentUser: !hasLiked,
        };
      }),
    );
  }
}
