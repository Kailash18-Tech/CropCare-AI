package com.cropcare.farmer.controller;

import com.cropcare.farmer.dto.FarmerRequest;
import com.cropcare.farmer.dto.FarmerResponse;
import com.cropcare.farmer.service.FarmerService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/farmers")
public class FarmerController {

    private final FarmerService farmerService;

    public FarmerController(FarmerService farmerService) {
        this.farmerService = farmerService;
    }

    @PostMapping
    public ResponseEntity<FarmerResponse> createFarmer(
            @Valid @RequestBody FarmerRequest request) {

        FarmerResponse response = farmerService.createFarmer(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<FarmerResponse>> getAllFarmers() {

        return ResponseEntity.ok(
                farmerService.getAllFarmers()
        );
    }

    @GetMapping("/{farmerId}")
    public ResponseEntity<FarmerResponse> getFarmerById(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                farmerService.getFarmerById(farmerId)
        );
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<FarmerResponse> getFarmerByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                farmerService.getFarmerByUserId(userId)
        );
    }

    @PutMapping("/{farmerId}")
    public ResponseEntity<FarmerResponse> updateFarmer(
            @PathVariable Long farmerId,
            @Valid @RequestBody FarmerRequest request) {

        return ResponseEntity.ok(
                farmerService.updateFarmer(farmerId, request)
        );
    }

    @DeleteMapping("/{farmerId}")
    public ResponseEntity<Void> deleteFarmer(
            @PathVariable Long farmerId) {

        farmerService.deleteFarmer(farmerId);

        return ResponseEntity.noContent().build();
    }
}