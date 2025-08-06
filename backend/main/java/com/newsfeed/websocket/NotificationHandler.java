package com.newsfeed.websocket;

import com.newsfeed.dto.NotificationDTO;
import com.newsfeed.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class NotificationHandler {

    private final NotificationService notificationService;

    @Autowired
    public NotificationHandler(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @MessageMapping("/notifications")
    @SendTo("/topic/notifications/{userId}")
    public NotificationDTO handleNotification(NotificationDTO notification) {
        return notificationService.processNotification(notification);
    }

    @MessageMapping("/mark-read")
    public void markNotificationRead(String notificationId) {
        notificationService.markNotificationRead(notificationId);
    }
}
