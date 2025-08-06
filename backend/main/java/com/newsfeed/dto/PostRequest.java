package com.newsfeed.dto;

import lombok.Data;

@Data
public class PostRequest {
    private String content;
    private String imageUrl;
} 