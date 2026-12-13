package com.cropcare.seedlab.controller;

import com.cropcare.seedlab.dto.SeedLabRequest;
import com.cropcare.seedlab.dto.SeedLabResponse;
import com.cropcare.seedlab.service.SeedLabService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seed-labs")
public class SeedLabController {

    private final SeedLabService seedLabService;

    public SeedLabController(SeedLabService seedLabService) {
        this.seedLabService = seedLabService;
    }

    // Create
    @PostMapping
    public ResponseEntity<SeedLabResponse> createSeedLab(
            @Valid @RequestBody SeedLabRequest request) {

        SeedLabResponse response =
                seedLabService.createSeedLab(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all
    @GetMapping
    public ResponseEntity<List<SeedLabResponse>> getAllSeedLabs() {

        return ResponseEntity.ok(
                seedLabService.getAllSeedLabs()
        );
    }

    // Get by ID
    @GetMapping("/{id}")
    public ResponseEntity<SeedLabResponse> getSeedLabById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                seedLabService.getSeedLabById(id)
        );
    }

    // Get by district
    @GetMapping("/district/{district}")
    public ResponseEntity<List<SeedLabResponse>> getByDistrict(
            @PathVariable String district) {

        return ResponseEntity.ok(
                seedLabService.getSeedLabsByDistrict(district)
        );
    }

    // Get active labs
    @GetMapping("/active")
    public ResponseEntity<List<SeedLabResponse>> getActiveLabs() {

        return ResponseEntity.ok(
                seedLabService.getActiveSeedLabs()
        );
    }

    // Get active labs by district
    @GetMapping("/active/district/{district}")
    public ResponseEntity<List<SeedLabResponse>>
    getActiveLabsByDistrict(
            @PathVariable String district) {

        return ResponseEntity.ok(
                seedLabService.getActiveSeedLabsByDistrict(district)
        );
    }

    // Update
    @PutMapping("/{id}")
    public ResponseEntity<SeedLabResponse> updateSeedLab(
            @PathVariable Long id,
            @Valid @RequestBody SeedLabRequest request) {

        return ResponseEntity.ok(
                seedLabService.updateSeedLab(id, request)
        );
    }

    // Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSeedLab(
            @PathVariable Long id) {

        seedLabService.deleteSeedLab(id);

        return ResponseEntity.ok(
                "Seed lab deleted successfully"
        );
    }
}