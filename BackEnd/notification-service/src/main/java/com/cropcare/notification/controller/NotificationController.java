package com.cropcare.notification.controller;

import com.cropcare.notification.dto.NotificationRequest;
import com.cropcare.notification.dto.NotificationResponse;
import com.cropcare.notification.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {

        this.notificationService = notificationService;
    }

    /*
     * Admin / Officer sends announcement to all farmers
     */
    @PostMapping("/send-all")
    public ResponseEntity<NotificationResponse> sendToAllFarmers(
            @Valid @RequestBody NotificationRequest request) {

        NotificationResponse response =
                notificationService.sendToAllFarmers(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    /*
     * Admin / System sends announcement to all officers
     */
    @PostMapping("/send-officers")
    public ResponseEntity<NotificationResponse> sendToAllOfficers(
            @Valid @RequestBody NotificationRequest request) {

        NotificationResponse response =
                notificationService.sendToAllOfficers(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    /*
     * Farmer receives all announcements
     */
    @GetMapping("/farmer")
    public ResponseEntity<List<NotificationResponse>>
    getFarmerNotifications() {

        return ResponseEntity.ok(
                notificationService.getAllFarmerNotifications()
        );
    }

    /*
     * Admin / Officer can see notifications they sent
     */
    @GetMapping("/sent/{senderId}")
    public ResponseEntity<List<NotificationResponse>>
    getSentNotifications(
            @PathVariable String senderId) {

        return ResponseEntity.ok(
                notificationService
                        .getNotificationsBySender(senderId)
        );
    }

    /*
     * Officer receives their notifications
     */
    @GetMapping("/officer/{officerId}")
    public ResponseEntity<List<NotificationResponse>>
    getOfficerNotifications(
            @PathVariable String officerId) {

        return ResponseEntity.ok(
                notificationService.getOfficerNotifications(officerId)
        );
    }
}