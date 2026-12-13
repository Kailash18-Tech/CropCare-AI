package com.cropcare.notification.dto;

import com.cropcare.notification.model.Notification;

import java.time.LocalDateTime;

public class NotificationResponse {

    private String id;
    private String senderId;
    private String senderRole;
    private String title;
    private String message;
    private String type;
    private String target;
    private LocalDateTime createdAt;

    public NotificationResponse() {
    }

    public NotificationResponse(Notification notification) {

        this.id = notification.getId();
        this.senderId = notification.getSenderId();
        this.senderRole = notification.getSenderRole();
        this.title = notification.getTitle();
        this.message = notification.getMessage();
        this.type = notification.getType();
        this.target = notification.getTarget();
        this.createdAt = notification.getCreatedAt();
    }

    public String getId() {
        return id;
    }

    public String getSenderId() {
        return senderId;
    }

    public String getSenderRole() {
        return senderRole;
    }

    public String getTitle() {
        return title;
    }

    public String getMessage() {
        return message;
    }

    public String getType() {
        return type;
    }

    public String getTarget() {
        return target;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}