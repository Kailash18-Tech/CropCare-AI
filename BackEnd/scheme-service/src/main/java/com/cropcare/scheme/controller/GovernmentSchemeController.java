package com.cropcare.scheme.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.cropcare.scheme.dto.GovernmentSchemeRequest;
import com.cropcare.scheme.dto.GovernmentSchemeResponse;
import com.cropcare.scheme.service.GovernmentSchemeService;

@RestController
@RequestMapping("/api/schemes")
@Validated
public class GovernmentSchemeController {

    private final GovernmentSchemeService schemeService;

    public GovernmentSchemeController(
            GovernmentSchemeService schemeService) {

        this.schemeService = schemeService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<GovernmentSchemeResponse>
    createScheme(
            @Valid @RequestBody
            GovernmentSchemeRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        schemeService.createScheme(request)
                );
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<GovernmentSchemeResponse>>
    getAllSchemes() {

        return ResponseEntity.ok(
                schemeService.getAllSchemes()
        );
    }

    // GET ACTIVE
    @GetMapping("/active")
    public ResponseEntity<List<GovernmentSchemeResponse>>
    getActiveSchemes() {

        return ResponseEntity.ok(
                schemeService.getActiveSchemes()
        );
    }

    // SEARCH
    @GetMapping("/search")
    public ResponseEntity<List<GovernmentSchemeResponse>>
    searchSchemes(
            @RequestParam String name) {

        return ResponseEntity.ok(
                schemeService.searchSchemes(name)
        );
    }

    // CATEGORY
    @GetMapping("/category/{category}")
    public ResponseEntity<List<GovernmentSchemeResponse>>
    getByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                schemeService.getByCategory(category)
        );
    }

    // STATE
    @GetMapping("/state/{state}")
    public ResponseEntity<List<GovernmentSchemeResponse>>
    getByState(
            @PathVariable String state) {

        return ResponseEntity.ok(
                schemeService.getByState(state)
        );
    }

    // GET BY ID
    @GetMapping("/{schemeId}")
    public ResponseEntity<GovernmentSchemeResponse>
    getSchemeById(
            @PathVariable Long schemeId) {

        return ResponseEntity.ok(
                schemeService.getSchemeById(schemeId)
        );
    }

    // UPDATE
    @PutMapping("/{schemeId}")
    public ResponseEntity<GovernmentSchemeResponse>
    updateScheme(
            @PathVariable Long schemeId,
            @Valid @RequestBody
            GovernmentSchemeRequest request) {

        return ResponseEntity.ok(
                schemeService.updateScheme(
                        schemeId,
                        request
                )
        );
    }

    // DELETE
    @DeleteMapping("/{schemeId}")
    public ResponseEntity<Void> deleteScheme(
            @PathVariable Long schemeId) {

        schemeService.deleteScheme(schemeId);

        return ResponseEntity.noContent().build();
    }

    // UPDATE STATUS
    @PatchMapping("/{schemeId}/status")
    public ResponseEntity<GovernmentSchemeResponse>
    updateStatus(
            @PathVariable Long schemeId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                schemeService.updateStatus(
                        schemeId,
                        status
                )
        );
    }
}