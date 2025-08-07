export interface User {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  bio?: string;
  profilePictureUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: number;
  content: string;
  imageUrl?: string;
  author: User;
  likes: number[];
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
  shares?: number;
}

export interface Comment {
  id: number;
  content: string;
  author: User;
  createdAt: string;
  updatedAt: string;
  parentId?: number;
}

export interface Notification {
  id: string;
  type: 'LIKE' | 'COMMENT' | 'FOLLOW' | 'MENTION';
  message: string;
  read: boolean;
  createdAt: string;
  user: User;
  post?: Post;
  comment?: Comment;
  actor: User;
}
