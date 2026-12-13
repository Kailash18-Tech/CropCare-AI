package com.cropcare.scheme.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cropcare.scheme.dto.GovernmentSchemeRequest;
import com.cropcare.scheme.dto.GovernmentSchemeResponse;
import com.cropcare.scheme.entity.GovernmentScheme;
import com.cropcare.scheme.exception.SchemeNotFoundException;
import com.cropcare.scheme.repository.GovernmentSchemeRepository;

@Service
public class GovernmentSchemeService {

    private final GovernmentSchemeRepository schemeRepository;
    private final org.springframework.web.client.RestTemplate restTemplate;

    public GovernmentSchemeService(
            GovernmentSchemeRepository schemeRepository,
            org.springframework.web.client.RestTemplate restTemplate) {

        this.schemeRepository = schemeRepository;
        this.restTemplate = restTemplate;
    }

    private void notifyOfficers(GovernmentScheme scheme) {
        try {
            java.util.Map<String, String> request = new java.util.HashMap<>();
            request.put("senderId", "SYSTEM");
            request.put("senderRole", "ADMIN");
            request.put("title", "New Government Scheme");
            request.put("message", scheme.getName() + " has been published.");
            request.put("type", "scheme");

            restTemplate.postForObject(
                    "http://notification-service/api/notifications/send-officers",
                    request,
                    Object.class
            );
        } catch (Exception e) {
            System.err.println("Failed to send notification: " + e.getMessage());
        }
    }

    // CREATE
    public GovernmentSchemeResponse createScheme(
            GovernmentSchemeRequest request) {

        GovernmentScheme scheme = new GovernmentScheme();

        mapRequestToEntity(request, scheme);

        GovernmentScheme savedScheme =
                schemeRepository.save(scheme);

        notifyOfficers(savedScheme);

        return mapToResponse(savedScheme);
    }

    // GET ALL
    public List<GovernmentSchemeResponse> getAllSchemes() {

        return schemeRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // GET BY ID
    public GovernmentSchemeResponse getSchemeById(
            Long schemeId) {

        GovernmentScheme scheme =
                schemeRepository.findById(schemeId)
                        .orElseThrow(() ->
                                new SchemeNotFoundException(
                                        "Scheme not found with ID: "
                                                + schemeId
                                )
                        );

        return mapToResponse(scheme);
    }

    // GET ACTIVE
    public List<GovernmentSchemeResponse> getActiveSchemes() {

        return schemeRepository
                .findByStatusIgnoreCase("ACTIVE")
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // SEARCH
    public List<GovernmentSchemeResponse> searchSchemes(
            String name) {

        return schemeRepository
                .findByNameContainingIgnoreCase(name)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // CATEGORY
    public List<GovernmentSchemeResponse> getByCategory(
            String category) {

        return schemeRepository
                .findByCategoryIgnoreCase(category)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // STATE
    public List<GovernmentSchemeResponse> getByState(
            String state) {

        return schemeRepository
                .findByStateIgnoreCase(state)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // UPDATE
    public GovernmentSchemeResponse updateScheme(
            Long schemeId,
            GovernmentSchemeRequest request) {

        GovernmentScheme scheme =
                schemeRepository.findById(schemeId)
                        .orElseThrow(() ->
                                new SchemeNotFoundException(
                                        "Scheme not found with ID: "
                                                + schemeId
                                )
                        );

        mapRequestToEntity(request, scheme);

        GovernmentScheme updatedScheme =
                schemeRepository.save(scheme);

        return mapToResponse(updatedScheme);
    }

    // DELETE
    public void deleteScheme(Long schemeId) {

        GovernmentScheme scheme =
                schemeRepository.findById(schemeId)
                        .orElseThrow(() ->
                                new SchemeNotFoundException(
                                        "Scheme not found with ID: "
                                                + schemeId
                                )
                        );

        schemeRepository.delete(scheme);
    }

    // UPDATE STATUS
    public GovernmentSchemeResponse updateStatus(
            Long schemeId,
            String status) {

        GovernmentScheme scheme =
                schemeRepository.findById(schemeId)
                        .orElseThrow(() ->
                                new SchemeNotFoundException(
                                        "Scheme not found with ID: "
                                                + schemeId
                                )
                        );

        scheme.setStatus(status);

        GovernmentScheme updatedScheme =
                schemeRepository.save(scheme);

        return mapToResponse(updatedScheme);
    }

    // REQUEST → ENTITY
    private void mapRequestToEntity(
            GovernmentSchemeRequest request,
            GovernmentScheme scheme) {

        scheme.setName(request.getName());
        scheme.setIcon(request.getIcon());
        scheme.setCategory(request.getCategory());
        scheme.setDescription(request.getDescription());
        scheme.setBenefit(request.getBenefit());
        scheme.setEligibility(request.getEligibility());
        scheme.setDepartment(request.getDepartment());
        scheme.setSchemeType(request.getSchemeType());
        scheme.setState(request.getState());
        scheme.setDocumentsRequired(
                request.getDocumentsRequired()
        );
        scheme.setApplicationProcess(
                request.getApplicationProcess()
        );
        scheme.setLastDate(request.getLastDate());
        scheme.setApplyUrl(request.getApplyUrl());

        if (request.getStatus() == null ||
                request.getStatus().isBlank()) {

            scheme.setStatus("ACTIVE");

        } else {

            scheme.setStatus(request.getStatus());
        }
    }

    // ENTITY → RESPONSE
    private GovernmentSchemeResponse mapToResponse(
            GovernmentScheme scheme) {

        return new GovernmentSchemeResponse(
                scheme.getSchemeId(),
                scheme.getName(),
                scheme.getIcon(),
                scheme.getCategory(),
                scheme.getDescription(),
                scheme.getBenefit(),
                scheme.getEligibility(),
                scheme.getDepartment(),
                scheme.getSchemeType(),
                scheme.getState(),
                scheme.getDocumentsRequired(),
                scheme.getApplicationProcess(),
                scheme.getLastDate(),
                scheme.getApplyUrl(),
                scheme.getStatus(),
                scheme.getCreatedAt(),
                scheme.getUpdatedAt()
        );
    }
}