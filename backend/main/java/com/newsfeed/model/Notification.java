package com.newsfeed.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String type; // LIKE, COMMENT, FOLLOW, MENTION

    @Column(nullable = false, length = 200)
    private String message;

    @Column(name = "created_at")
    private java.sql.Timestamp createdAt;

    @Column
    private boolean read;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "post_id")
    private Post post;

    @ManyToOne
    @JoinColumn(name = "comment_id")
    private Comment comment;

    @ManyToOne
    @JoinColumn(name = "actor_id")
    private User actor; // The user who triggered this notification
}
