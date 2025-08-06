package com.newsfeed.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import com.newsfeed.model.User;
import com.newsfeed.model.Post;
import com.newsfeed.model.Comment;
import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NotificationDTO {
    private String id;
    private String type;
    private String message;
    private boolean read;
    private Date createdAt;
    private User user;
    private Post post;
    private Comment comment;
    private User actor;
} 