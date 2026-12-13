package com.cropcare.farmer.controller;

import com.cropcare.farmer.dto.LandRequest;
import com.cropcare.farmer.dto.LandResponse;
import com.cropcare.farmer.service.LandService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class LandController {

    private final LandService landService;

    public LandController(LandService landService) {
        this.landService = landService;
    }

    @PostMapping("/farmers/{farmerId}/lands")
    public ResponseEntity<LandResponse> createLand(
            @PathVariable Long farmerId,
            @Valid @RequestBody LandRequest request) {

        LandResponse response =
                landService.createLand(farmerId, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/farmers/{farmerId}/lands")
    public ResponseEntity<List<LandResponse>> getLandsByFarmer(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                landService.getLandsByFarmer(farmerId)
        );
    }

    @GetMapping("/lands/{landId}")
    public ResponseEntity<LandResponse> getLandById(
            @PathVariable Long landId) {

        return ResponseEntity.ok(
                landService.getLandById(landId)
        );
    }

    @PutMapping("/lands/{landId}")
    public ResponseEntity<LandResponse> updateLand(
            @PathVariable Long landId,
            @Valid @RequestBody LandRequest request) {

        return ResponseEntity.ok(
                landService.updateLand(landId, request)
        );
    }

    @DeleteMapping("/lands/{landId}")
    public ResponseEntity<Void> deleteLand(
            @PathVariable Long landId) {

        landService.deleteLand(landId);

        return ResponseEntity.noContent().build();
    }
}