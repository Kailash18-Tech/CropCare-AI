package com.cropcare.disease.service;

import com.cropcare.disease.dto.DiseaseAlertRequest;
import com.cropcare.disease.dto.DiseaseAlertResponse;
import com.cropcare.disease.entity.DiseaseAlert;
import com.cropcare.disease.repository.DiseaseAlertRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiseaseAlertService {

    private final DiseaseAlertRepository diseaseAlertRepository;

    public DiseaseAlertService(
            DiseaseAlertRepository diseaseAlertRepository) {

        this.diseaseAlertRepository = diseaseAlertRepository;
    }

    public DiseaseAlertResponse createAlert(
            DiseaseAlertRequest request) {

        DiseaseAlert alert = new DiseaseAlert();

        alert.setDiseaseName(request.getDiseaseName());
        alert.setCropName(request.getCropName());
        alert.setDistrict(request.getDistrict());
        alert.setMessage(request.getMessage());
        alert.setSeverity(request.getSeverity());

        DiseaseAlert saved =
                diseaseAlertRepository.save(alert);

        return mapToResponse(saved);
    }

    public List<DiseaseAlertResponse> getActiveAlerts() {

        return diseaseAlertRepository
                .findByActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<DiseaseAlertResponse> getAlertsByDistrict(
            String district) {

        return diseaseAlertRepository
                .findByDistrictIgnoreCaseAndActiveTrueOrderByCreatedAtDesc(
                        district
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private DiseaseAlertResponse mapToResponse(
            DiseaseAlert alert) {

        return new DiseaseAlertResponse(
                alert.getId(),
                alert.getDiseaseName(),
                alert.getCropName(),
                alert.getDistrict(),
                alert.getMessage(),
                alert.getSeverity(),
                alert.getCreatedAt(),
                alert.getActive()
        );
    }
}