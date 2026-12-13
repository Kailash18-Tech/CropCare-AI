package com.cropcare.disease.controller;

import com.cropcare.disease.dto.DiseaseAlertRequest;
import com.cropcare.disease.dto.DiseaseAlertResponse;
import com.cropcare.disease.service.DiseaseAlertService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/diseases/alerts")
public class DiseaseAlertController {

    private final DiseaseAlertService diseaseAlertService;

    public DiseaseAlertController(
            DiseaseAlertService diseaseAlertService) {

        this.diseaseAlertService =
                diseaseAlertService;
    }

    @GetMapping
    public ResponseEntity<List<DiseaseAlertResponse>>
    getActiveAlerts() {

        return ResponseEntity.ok(
                diseaseAlertService.getActiveAlerts()
        );
    }

    @GetMapping("/district/{district}")
    public ResponseEntity<List<DiseaseAlertResponse>>
    getAlertsByDistrict(
            @PathVariable String district) {

        return ResponseEntity.ok(
                diseaseAlertService
                        .getAlertsByDistrict(district)
        );
    }

    @PostMapping
    public ResponseEntity<DiseaseAlertResponse> createAlert(
            @Valid @RequestBody DiseaseAlertRequest request) {

        return ResponseEntity.ok(
                diseaseAlertService.createAlert(request)
        );
    }
}