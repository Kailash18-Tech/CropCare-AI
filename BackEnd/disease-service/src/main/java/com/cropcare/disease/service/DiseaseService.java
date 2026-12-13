package com.cropcare.disease.service;

import com.cropcare.disease.dto.DiseaseResponse;
import com.cropcare.disease.entity.Disease;
import com.cropcare.disease.exception.DiseaseNotFoundException;
import com.cropcare.disease.repository.DiseaseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiseaseService {

    private final DiseaseRepository diseaseRepository;

    public DiseaseService(DiseaseRepository diseaseRepository) {
        this.diseaseRepository = diseaseRepository;
    }

    public List<DiseaseResponse> getAllDiseases() {

        return diseaseRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public DiseaseResponse getDiseaseById(Long id) {

        Disease disease = diseaseRepository.findById(id)
                .orElseThrow(() ->
                        new DiseaseNotFoundException(
                                "Disease not found with id: " + id
                        )
                );

        return mapToResponse(disease);
    }

    public List<DiseaseResponse> getDiseasesByCrop(String cropName) {

        return diseaseRepository
                .findByCropNameIgnoreCase(cropName)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public Disease findByName(String name) {

        return diseaseRepository.findFirstByNameIgnoreCase(name)
                .orElseThrow(() ->
                        new DiseaseNotFoundException(
                                "Disease not found: " + name
                        )
                );
    }

    private DiseaseResponse mapToResponse(Disease disease) {

        return new DiseaseResponse(
                disease.getId(),
                disease.getName(),
                disease.getCropName(),
                disease.getDescription(),
                disease.getSymptoms(),
                disease.getCauses(),
                disease.getPrevention(),
                disease.getTreatment(),
                disease.getRecommendations(),
                disease.getDefaultSeverity()
        );
    }
}