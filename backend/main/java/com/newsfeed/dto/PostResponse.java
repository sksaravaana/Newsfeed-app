package com.newsfeed.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import com.newsfeed.model.User;
import com.newsfeed.model.Comment;
import java.util.List;
import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostResponse {
    private Long id;
    private String content;
    private String imageUrl;
    private User author;
    private List<Long> likes;
    private List<Comment> comments;
    private Date createdAt;
    private Date updatedAt;
    private Integer shares;
} 