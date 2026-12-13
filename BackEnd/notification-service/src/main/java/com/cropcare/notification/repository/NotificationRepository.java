package com.cropcare.notification.repository;

import com.cropcare.notification.model.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface NotificationRepository
        extends MongoRepository<Notification, String> {

    List<Notification> findByTargetOrderByCreatedAtDesc(String target);

    List<Notification> findByTargetInOrderByCreatedAtDesc(List<String> targets);

    List<Notification> findBySenderIdOrderByCreatedAtDesc(String senderId);
}