package com.cropcare.disease.controller;

import com.cropcare.disease.dto.DiseaseDetectionResponse;
import com.cropcare.disease.service.DiseaseDetectionService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/diseases")
public class DiseaseDetectionController {

    private final DiseaseDetectionService diseaseDetectionService;

    public DiseaseDetectionController(
            DiseaseDetectionService diseaseDetectionService) {

        this.diseaseDetectionService =
                diseaseDetectionService;
    }

    @PostMapping(
            value = "/detect",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<DiseaseDetectionResponse> detectDisease(

            @RequestParam("image")
            MultipartFile image,

            @RequestHeader(value = "X-User-Id", required = false)
            Long userId,

            @RequestHeader(value = "X-User-Role", required = false)
            String userRole,

            @RequestHeader(value = "Authorization", required = false)
            String authHeader,

            @RequestParam(value = "cropName", required = false)
            String cropName) {

        DiseaseDetectionResponse response =
                diseaseDetectionService.detectDisease(
                        image,
                        userId,
                        userRole,
                        authHeader,
                        cropName
                );

        return ResponseEntity.ok(response);
    }
}