package com.cropcare.farmer.service;

import com.cropcare.farmer.dto.FarmerRequest;
import com.cropcare.farmer.dto.FarmerResponse;
import com.cropcare.farmer.entity.Farmer;
import com.cropcare.farmer.exception.FarmerNotFoundException;
import com.cropcare.farmer.repository.FarmerRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class FarmerService {

    private final FarmerRepository farmerRepository;
    private final org.springframework.web.client.RestTemplate restTemplate;

    public FarmerService(FarmerRepository farmerRepository, org.springframework.web.client.RestTemplate restTemplate) {
        this.farmerRepository = farmerRepository;
        this.restTemplate = restTemplate;
    }

    public FarmerResponse createFarmer(FarmerRequest request) {

        if (farmerRepository.existsByUserId(request.getUserId())) {
            throw new IllegalArgumentException(
                "Farmer already exists for user ID: " + request.getUserId()
            );
        }

        if (farmerRepository.existsByFarmerCode(request.getFarmerCode())) {
            throw new IllegalArgumentException(
                "Farmer code already exists: " + request.getFarmerCode()
            );
        }

        Farmer farmer = new Farmer();

        farmer.setUserId(request.getUserId());
        farmer.setFarmerCode(request.getFarmerCode());
        farmer.setFatherName(request.getFatherName());
        farmer.setDateOfBirth(request.getDateOfBirth());
        farmer.setGender(request.getGender());
        farmer.setPhone(request.getPhone());
        farmer.setAddress(request.getAddress());
        farmer.setVillage(request.getVillage());
        farmer.setTaluk(request.getTaluk());
        farmer.setDistrict(request.getDistrict());
        farmer.setState(request.getState());
        farmer.setPincode(request.getPincode());

        farmer.setStatus("ACTIVE");
        farmer.setCreatedAt(LocalDateTime.now());
        farmer.setUpdatedAt(LocalDateTime.now());

        Farmer savedFarmer = farmerRepository.save(farmer);

        return mapToResponse(savedFarmer);
    }

    @Transactional(readOnly = true)
    public FarmerResponse getFarmerById(Long farmerId) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found with ID: " + farmerId
                    )
                );

        return mapToResponse(farmer);
    }

    @Transactional(readOnly = true)
    public FarmerResponse getFarmerByUserId(Long userId) {

        Farmer farmer = farmerRepository.findByUserId(userId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found for user ID: " + userId
                    )
                );

        return mapToResponse(farmer);
    }

    @Transactional(readOnly = true)
    public List<FarmerResponse> getAllFarmers() {

        return farmerRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public FarmerResponse updateFarmer(
            Long farmerId,
            FarmerRequest request) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found with ID: " + farmerId
                    )
                );

        farmer.setFatherName(request.getFatherName());
        farmer.setDateOfBirth(request.getDateOfBirth());
        farmer.setGender(request.getGender());
        farmer.setPhone(request.getPhone());
        farmer.setAddress(request.getAddress());
        farmer.setVillage(request.getVillage());
        farmer.setTaluk(request.getTaluk());
        farmer.setDistrict(request.getDistrict());
        farmer.setState(request.getState());
        farmer.setPincode(request.getPincode());
        farmer.setUpdatedAt(LocalDateTime.now());

        Farmer updatedFarmer = farmerRepository.save(farmer);

        return mapToResponse(updatedFarmer);
    }

    public void deleteFarmer(Long farmerId) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found with ID: " + farmerId
                    )
                );

        Long userId = farmer.getUserId();

        // 1. Delete associated User record first
        try {
            org.springframework.web.context.request.ServletRequestAttributes attributes =
                (org.springframework.web.context.request.ServletRequestAttributes) org.springframework.web.context.request.RequestContextHolder.getRequestAttributes();

            org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
            if (attributes != null) {
                String authUserId = attributes.getRequest().getHeader("X-User-Id");
                String authUserRole = attributes.getRequest().getHeader("X-User-Role");
                String authorization = attributes.getRequest().getHeader("Authorization");
                if (authUserId != null) {
                    headers.set("X-User-Id", authUserId);
                }
                if (authUserRole != null) {
                    headers.set("X-User-Role", authUserRole);
                }
                if (authorization != null) {
                    headers.set("Authorization", authorization);
                }
            }
            org.springframework.http.HttpEntity<Void> requestEntity = new org.springframework.http.HttpEntity<>(headers);

            restTemplate.exchange(
                "http://user-service/api/users/" + userId,
                org.springframework.http.HttpMethod.DELETE,
                requestEntity,
                Void.class
            );
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete associated user profile. Farmer deletion aborted: " + e.getMessage(), e);
        }

        // 2. Delete Farmer if User deletion was successful
        farmerRepository.delete(farmer);
    }

    private FarmerResponse mapToResponse(Farmer farmer) {

        FarmerResponse response = new FarmerResponse();

        response.setFarmerId(farmer.getFarmerId());
        response.setUserId(farmer.getUserId());
        response.setFarmerCode(farmer.getFarmerCode());
        response.setFatherName(farmer.getFatherName());
        response.setDateOfBirth(farmer.getDateOfBirth());
        response.setGender(farmer.getGender());
        response.setPhone(farmer.getPhone());
        response.setAddress(farmer.getAddress());
        response.setVillage(farmer.getVillage());
        response.setTaluk(farmer.getTaluk());
        response.setDistrict(farmer.getDistrict());
        response.setState(farmer.getState());
        response.setPincode(farmer.getPincode());
        response.setStatus(farmer.getStatus());
        response.setCreatedAt(farmer.getCreatedAt());
        response.setUpdatedAt(farmer.getUpdatedAt());

        return response;
    }
}