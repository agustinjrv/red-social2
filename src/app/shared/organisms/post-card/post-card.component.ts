import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Post } from 'src/app/interfaces/post';

export interface ICommentEmit {
  postId: string;
  content: string;
}

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
})
export class PostCardComponent {
  @Input({ required: true }) post: Post | null = null;
  @Output() toggleLikeEvent = new EventEmitter<string>();
  @Output() addCommentEvent = new EventEmitter<ICommentEmit>();

  toggleLike(postId: string) {
    this.toggleLikeEvent.emit(postId);
  }

  addComment(postId: string, content: string) {
    this.addCommentEvent.emit({ postId, content });
  }
}
