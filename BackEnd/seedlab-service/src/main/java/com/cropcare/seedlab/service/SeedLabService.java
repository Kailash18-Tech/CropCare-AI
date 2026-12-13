package com.cropcare.seedlab.service;

import com.cropcare.seedlab.dto.SeedLabRequest;
import com.cropcare.seedlab.dto.SeedLabResponse;
import com.cropcare.seedlab.entity.SeedLab;
import com.cropcare.seedlab.exception.SeedLabNotFoundException;
import com.cropcare.seedlab.repository.SeedLabRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SeedLabService {

    private final SeedLabRepository seedLabRepository;

    public SeedLabService(SeedLabRepository seedLabRepository) {
        this.seedLabRepository = seedLabRepository;
    }

    // Create
    public SeedLabResponse createSeedLab(SeedLabRequest request) {

        SeedLab seedLab = new SeedLab();

        seedLab.setLabName(request.getLabName());
        seedLab.setDistrict(request.getDistrict());
        seedLab.setLocation(request.getLocation());
        seedLab.setAddress(request.getAddress());
        seedLab.setLabType(request.getLabType());
        seedLab.setServices(request.getServices());
        seedLab.setContact(request.getContact());
        seedLab.setStatus(request.getStatus());
        seedLab.setLocationUrl(request.getLocationUrl());

        SeedLab savedLab = seedLabRepository.save(seedLab);

        return convertToResponse(savedLab);
    }

    // Get all
    public List<SeedLabResponse> getAllSeedLabs() {

        return seedLabRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get by ID
    public SeedLabResponse getSeedLabById(Long id) {

        SeedLab seedLab = seedLabRepository.findById(id)
                .orElseThrow(() ->
                        new SeedLabNotFoundException(
                                "Seed lab not found with id: " + id
                        )
                );

        return convertToResponse(seedLab);
    }

    // Get by district
    public List<SeedLabResponse> getSeedLabsByDistrict(String district) {

        return seedLabRepository.findByDistrictIgnoreCase(district)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get active labs
    public List<SeedLabResponse> getActiveSeedLabs() {

        return seedLabRepository.findByStatusIgnoreCase("ACTIVE")
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get active labs by district
    public List<SeedLabResponse> getActiveSeedLabsByDistrict(
            String district) {

        return seedLabRepository
                .findByDistrictIgnoreCaseAndStatusIgnoreCase(
                        district,
                        "ACTIVE"
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update
    public SeedLabResponse updateSeedLab(
            Long id,
            SeedLabRequest request) {

        SeedLab seedLab = seedLabRepository.findById(id)
                .orElseThrow(() ->
                        new SeedLabNotFoundException(
                                "Seed lab not found with id: " + id
                        )
                );

        seedLab.setLabName(request.getLabName());
        seedLab.setDistrict(request.getDistrict());
        seedLab.setLocation(request.getLocation());
        seedLab.setAddress(request.getAddress());
        seedLab.setLabType(request.getLabType());
        seedLab.setServices(request.getServices());
        seedLab.setContact(request.getContact());
        seedLab.setStatus(request.getStatus());
        seedLab.setLocationUrl(request.getLocationUrl());

        SeedLab updatedLab = seedLabRepository.save(seedLab);

        return convertToResponse(updatedLab);
    }

    // Delete
    public void deleteSeedLab(Long id) {

        SeedLab seedLab = seedLabRepository.findById(id)
                .orElseThrow(() ->
                        new SeedLabNotFoundException(
                                "Seed lab not found with id: " + id
                        )
                );

        seedLabRepository.delete(seedLab);
    }

    // Convert entity to response
    private SeedLabResponse convertToResponse(SeedLab seedLab) {

        return new SeedLabResponse(
                seedLab.getId(),
                seedLab.getLabName(),
                seedLab.getDistrict(),
                seedLab.getLocation(),
                seedLab.getAddress(),
                seedLab.getLabType(),
                seedLab.getServices(),
                seedLab.getContact(),
                seedLab.getStatus(),
                seedLab.getLocationUrl()
        );
    }
}