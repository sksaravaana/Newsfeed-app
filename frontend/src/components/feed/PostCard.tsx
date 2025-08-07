import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Avatar,
  IconButton,
  Box,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  ChatBubble as CommentIcon,
  Share as ShareIcon,
  FavoriteBorder as FavoriteBorderIcon,
} from '@mui/icons-material';
import { useAppDispatch } from '../../store';
import { likePost, commentOnPost, sharePost } from '../../store/slices/postSlice';
import { Post } from '../../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const dispatch = useAppDispatch();

  const handleLike = () => {
    dispatch(likePost(post.id));
  };

  const handleComment = () => {
    dispatch(commentOnPost({ postId: post.id, content: '' }));
  };

  const handleShare = () => {
    dispatch(sharePost(post.id));
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar src={post.author.profilePictureUrl} sx={{ mr: 2 }} />
          <Typography variant="subtitle1">
            {post.author.fullName || post.author.username}
          </Typography>
        </Box>
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt="post"
            style={{ width: '100%', height: 'auto' }}
          />
        )}
        <Typography variant="body1" sx={{ mt: 2 }}>
          {post.content}
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton onClick={handleLike} color={post.likes.includes(post.author.id) ? 'error' : 'default'}>
          {post.likes.includes(post.author.id) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Typography variant="body2" sx={{ ml: 1 }}>
          {post.likes.length}
        </Typography>
        <IconButton onClick={handleComment}>
          <CommentIcon />
        </IconButton>
        <Typography variant="body2" sx={{ ml: 1 }}>
          {post.comments.length}
        </Typography>
        <IconButton onClick={handleShare}>
          <ShareIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default PostCard;
