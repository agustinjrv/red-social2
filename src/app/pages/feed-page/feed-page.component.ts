import { Component, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PostStore } from '../../store/post.store';
import { AuthStore } from '../../store/auth.store';
import { Post } from '../../interfaces/post';
import {
  ICommentEmit,
  PostCardComponent,
} from 'src/app/shared/organisms/post-card/post-card.component';

@Component({
  selector: 'app-feed-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PostCardComponent],
  templateUrl: './feed-page.component.html',
  styleUrls: ['./feed-page.component.scss'],
})
export class FeedPageComponent {
  private postStore = inject(PostStore);
  public authStore = inject(AuthStore);
  private fb = inject(FormBuilder);
  selectedImage: string | null = null;

  posts: Signal<Post[]> = this.postStore.posts;

  form = this.fb.group({
    content: ['', Validators.required],
  });

  createPost() {
    if (this.form.invalid) return;

    const user = this.authStore.user();
    if (!user) return;

    this.postStore.createPost({
      id: crypto.randomUUID(),
      author: user,
      content: this.form.value.content!,
      image: this.selectedImage ?? undefined,
      likes: [],
      comments: [],
      createdAt: new Date(),
    });

    this.form.reset();
    this.selectedImage = null;
  }

  addComment(comment: ICommentEmit) {
    const { postId, content } = comment;
    const user = this.authStore.user();
    if (!user || !content.trim()) return;

    this.postStore.addComment({
      id: crypto.randomUUID(),
      postId,
      author: user,
      content,
      createdAt: new Date(),
    });
  }

  toggleLike(postId: string) {
    const user = this.authStore.user();
    if (!user) return;

    this.postStore.toggleLike(postId, user.id);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.selectedImage = reader.result as string;
    };

    reader.readAsDataURL(file);
  }
}
