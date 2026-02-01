import { Post, Comment, User } from '../types';

const BASE_URL = 'https://dummyjson.com';
const POSTS_PER_PAGE = 10;

interface DummyJSONPost {
  id: number;
  title: string;
  body: string;
  userId: number;
  tags: string[];
  reactions: { likes: number; dislikes: number };
}

interface DummyJSONComment {
  id: number;
  body: string;
  postId: number;
  user: {
    id: number;
    username: string;
    fullName: string;
  };
}

interface DummyJSONUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}

export const fetchPosts = async (page: number): Promise<Post[]> => {
  const skip = (page - 1) * POSTS_PER_PAGE;
  const response = await fetch(
    `${BASE_URL}/posts?limit=${POSTS_PER_PAGE}&skip=${skip}`
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }
  
  const data = await response.json();
  return data.posts.map((post: DummyJSONPost) => ({
    id: post.id,
    userId: post.userId,
    title: post.title,
    body: post.body,
  }));
};

export const fetchPostById = async (id: number): Promise<Post> => {
  const response = await fetch(`${BASE_URL}/posts/${id}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch post');
  }
  
  const post: DummyJSONPost = await response.json();
  return {
    id: post.id,
    userId: post.userId,
    title: post.title,
    body: post.body,
  };
};

export const fetchCommentsByPostId = async (postId: number): Promise<Comment[]> => {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }
  
  const data = await response.json();
  return data.comments.map((comment: DummyJSONComment) => ({
    id: comment.id,
    postId: comment.postId,
    name: comment.user.fullName,
    email: `${comment.user.username}@example.com`,
    body: comment.body,
  }));
};

export const fetchUserById = async (id: number): Promise<User> => {
  const response = await fetch(`${BASE_URL}/users/${id}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  
  const user: DummyJSONUser = await response.json();
  return {
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    username: user.username,
    email: user.email,
  };
};
