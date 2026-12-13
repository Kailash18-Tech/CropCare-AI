package com.cropcare.notification.service;

import com.cropcare.notification.dto.NotificationRequest;
import com.cropcare.notification.dto.NotificationResponse;
import com.cropcare.notification.model.Notification;
import com.cropcare.notification.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public NotificationResponse sendToAllFarmers(
            NotificationRequest request) {

        String role = request.getSenderRole().toUpperCase();

        if (!role.equals("ADMIN") && !role.equals("OFFICER")) {
            throw new IllegalArgumentException(
                    "Only ADMIN or OFFICER can send notifications"
            );
        }

        Notification notification = new Notification();

        notification.setSenderId(request.getSenderId());
        notification.setSenderRole(role);
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setTarget("ALL_FARMERS");
        notification.setCreatedAt(LocalDateTime.now());

        Notification saved =
                notificationRepository.save(notification);

        return new NotificationResponse(saved);
    }

    public NotificationResponse sendToAllOfficers(
            NotificationRequest request) {

        String role = request.getSenderRole().toUpperCase();

        if (!role.equals("ADMIN") && !role.equals("OFFICER")) {
            throw new IllegalArgumentException(
                    "Only ADMIN or OFFICER can send notifications"
            );
        }

        Notification notification = new Notification();

        notification.setSenderId(request.getSenderId());
        notification.setSenderRole(role);
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setTarget("ALL_OFFICERS");
        notification.setCreatedAt(LocalDateTime.now());

        Notification saved =
                notificationRepository.save(notification);

        return new NotificationResponse(saved);
    }

    public List<NotificationResponse> getAllFarmerNotifications() {

        return notificationRepository
                .findByTargetOrderByCreatedAtDesc("ALL_FARMERS")
                .stream()
                .map(NotificationResponse::new)
                .toList();
    }

    public List<NotificationResponse> getNotificationsBySender(
            String senderId) {

        return notificationRepository
                .findBySenderIdOrderByCreatedAtDesc(senderId)
                .stream()
                .map(NotificationResponse::new)
                .toList();
    }

    public List<NotificationResponse> getOfficerNotifications(String officerId) {
        return notificationRepository
                .findByTargetInOrderByCreatedAtDesc(List.of("ALL_OFFICERS", officerId))
                .stream()
                .map(NotificationResponse::new)
                .toList();
    }
}