package com.newsfeed.service;

import com.newsfeed.dto.PostRequest;
import com.newsfeed.dto.PostResponse;
import com.newsfeed.model.Post;
import com.newsfeed.model.User;
import com.newsfeed.model.Comment;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Set;
import java.util.Date;
import java.util.Optional;

@Service
public class PostService {
    
    // In a real application, you would inject repositories here
    // For now, we'll use simple in-memory storage
    
    public PostResponse createPost(PostRequest request) {
        // Create a mock post for now
        Post post = new Post();
        post.setId(System.currentTimeMillis()); // Mock ID
        post.setContent(request.getContent());
        post.setImageUrl(request.getImageUrl());
        
        User author = new User();
        author.setId(1L);
        author.setUsername("mockuser");
        post.setAuthor(author);
        
        post.setLikes(new HashSet<>());
        post.setComments(new HashSet<>());
        post.setCreatedAt(new java.sql.Timestamp(System.currentTimeMillis()));
        post.setUpdatedAt(new java.sql.Timestamp(System.currentTimeMillis()));
        
        return convertToResponse(post);
    }
    
    public String uploadImage(MultipartFile file) {
        // Mock implementation
        return "image-uploaded-successfully";
    }
    
    public List<PostResponse> getFeed(Integer page, Integer size) {
        // Return empty list for now
        return new ArrayList<>();
    }
    
    public PostResponse getPost(Long id) {
        // Return null for now
        return null;
    }
    
    public void likePost(Long id) {
        // Mock implementation
    }
    
    public void addComment(Long id, String comment) {
        // Mock implementation
    }
    
    public void sharePost(Long id) {
        // Mock implementation
    }
    
    private PostResponse convertToResponse(Post post) {
        PostResponse response = new PostResponse();
        response.setId(post.getId());
        response.setContent(post.getContent());
        response.setImageUrl(post.getImageUrl());
        response.setAuthor(post.getAuthor());
        
        // Convert Set<User> to List<Long> for likes
        List<Long> likeIds = new ArrayList<>();
        for (User user : post.getLikes()) {
            likeIds.add(user.getId());
        }
        response.setLikes(likeIds);
        
        // Convert Set<Comment> to List<Comment> for comments
        response.setComments(new ArrayList<>(post.getComments()));
        response.setCreatedAt(new Date(post.getCreatedAt().getTime()));
        response.setUpdatedAt(new Date(post.getUpdatedAt().getTime()));
        response.setShares(0); // Mock value since Post model doesn't have shares
        return response;
    }
} 