package com.cropcare.disease.controller;

import com.cropcare.disease.dto.DiseaseResponse;
import com.cropcare.disease.service.DiseaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/diseases")
public class DiseaseController {

    private final DiseaseService diseaseService;

    public DiseaseController(DiseaseService diseaseService) {
        this.diseaseService = diseaseService;
    }

    @GetMapping
    public ResponseEntity<List<DiseaseResponse>> getAllDiseases() {

        return ResponseEntity.ok(
                diseaseService.getAllDiseases()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiseaseResponse> getDiseaseById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                diseaseService.getDiseaseById(id)
        );
    }

    @GetMapping("/crop/{cropName}")
    public ResponseEntity<List<DiseaseResponse>> getDiseasesByCrop(
            @PathVariable String cropName) {

        return ResponseEntity.ok(
                diseaseService.getDiseasesByCrop(cropName)
        );
    }
}