import React, { useEffect, useRef } from 'react';
import {
  Container,
  Box,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchPosts, loadMorePosts } from '../../store/slices/postSlice';
import PostCard from './PostCard';
import { Post } from '../../types';
import { useLocation } from 'react-router-dom';

const Feed: React.FC = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error, hasMore } = useAppSelector((state) => state.posts);
  const location = useLocation();
  const observer = useRef<IntersectionObserver | null>(null);
  const lastPostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (loading) return;

    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          dispatch(loadMorePosts());
        }
      },
      { threshold: 1 }
    );

    if (lastPostRef.current) {
      observer.current.observe(lastPostRef.current);
    }
  }, [loading, dispatch, hasMore]);

  return (
    <Container maxWidth="md">
      {error && (
        <Snackbar open autoHideDuration={6000}>
          <Alert severity="error">{error}</Alert>
        </Snackbar>
      )}
      <Box sx={{ mt: 4, mb: 4 }}>
        {posts.map((post: Post, index: number) => (
          <React.Fragment key={post.id}>
            <PostCard post={post} />
            {index === posts.length - 1 && (
              <div ref={lastPostRef}>
                {loading && <CircularProgress size={24} sx={{ display: 'block', mx: 'auto' }} />}
              </div>
            )}
          </React.Fragment>
        ))}
      </Box>
    </Container>
  );
};

export default Feed;
