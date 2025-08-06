package com.newsfeed.controller;

import com.newsfeed.dto.PostRequest;
import com.newsfeed.dto.PostResponse;
import com.newsfeed.service.PostService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<PostResponse> createPost(@RequestBody PostRequest request) {
        return ResponseEntity.ok(postService.createPost(request));
    }

    @PostMapping("/upload")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(postService.uploadImage(file));
    }

    @GetMapping
    public ResponseEntity<List<PostResponse>> getFeed(@RequestParam(required = false) Integer page,
                                                    @RequestParam(required = false) Integer size) {
        return ResponseEntity.ok(postService.getFeed(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PostResponse> getPost(@PathVariable Long id) {
        return ResponseEntity.ok(postService.getPost(id));
    }

    @PostMapping("/{id}/like")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Void> likePost(@PathVariable Long id) {
        postService.likePost(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/comment")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Void> addComment(@PathVariable Long id, @RequestBody String comment) {
        postService.addComment(id, comment);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/share")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Void> sharePost(@PathVariable Long id) {
        postService.sharePost(id);
        return ResponseEntity.ok().build();
    }
}
