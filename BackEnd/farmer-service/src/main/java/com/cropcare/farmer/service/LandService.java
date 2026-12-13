package com.cropcare.farmer.service;

import com.cropcare.farmer.dto.LandRequest;
import com.cropcare.farmer.dto.LandResponse;
import com.cropcare.farmer.entity.Farmer;
import com.cropcare.farmer.entity.Land;
import com.cropcare.farmer.exception.FarmerNotFoundException;
import com.cropcare.farmer.exception.LandNotFoundException;
import com.cropcare.farmer.repository.FarmerRepository;
import com.cropcare.farmer.repository.LandRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class LandService {

    private final LandRepository landRepository;
    private final FarmerRepository farmerRepository;

    public LandService(
            LandRepository landRepository,
            FarmerRepository farmerRepository) {

        this.landRepository = landRepository;
        this.farmerRepository = farmerRepository;
    }

    public LandResponse createLand(
            Long farmerId,
            LandRequest request) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found with ID: " + farmerId
                    )
                );

        Land land = new Land();

        land.setFarmer(farmer);
        land.setSurveyNumber(request.getSurveyNumber());
        land.setArea(request.getArea());
        land.setAreaUnit(request.getAreaUnit());
        land.setSoilType(request.getSoilType());
        land.setIrrigationType(request.getIrrigationType());
        land.setLocation(request.getLocation());
        land.setCreatedAt(LocalDateTime.now());

        Land savedLand = landRepository.save(land);

        return mapToResponse(savedLand);
    }

    @Transactional(readOnly = true)
    public List<LandResponse> getLandsByFarmer(Long farmerId) {

        if (!farmerRepository.existsById(farmerId)) {
            throw new FarmerNotFoundException(
                "Farmer not found with ID: " + farmerId
            );
        }

        return landRepository.findByFarmerFarmerId(farmerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public LandResponse getLandById(Long landId) {

        Land land = landRepository.findById(landId)
                .orElseThrow(() ->
                    new LandNotFoundException(
                        "Land not found with ID: " + landId
                    )
                );

        return mapToResponse(land);
    }

    public LandResponse updateLand(
            Long landId,
            LandRequest request) {

        Land land = landRepository.findById(landId)
                .orElseThrow(() ->
                    new LandNotFoundException(
                        "Land not found with ID: " + landId
                    )
                );

        land.setSurveyNumber(request.getSurveyNumber());
        land.setArea(request.getArea());
        land.setAreaUnit(request.getAreaUnit());
        land.setSoilType(request.getSoilType());
        land.setIrrigationType(request.getIrrigationType());
        land.setLocation(request.getLocation());

        Land updatedLand = landRepository.save(land);

        return mapToResponse(updatedLand);
    }

    public void deleteLand(Long landId) {

        Land land = landRepository.findById(landId)
                .orElseThrow(() ->
                    new LandNotFoundException(
                        "Land not found with ID: " + landId
                    )
                );

        landRepository.delete(land);
    }

    private LandResponse mapToResponse(Land land) {

        LandResponse response = new LandResponse();

        response.setLandId(land.getLandId());
        response.setFarmerId(land.getFarmer().getFarmerId());
        response.setSurveyNumber(land.getSurveyNumber());
        response.setArea(land.getArea());
        response.setAreaUnit(land.getAreaUnit());
        response.setSoilType(land.getSoilType());
        response.setIrrigationType(land.getIrrigationType());
        response.setLocation(land.getLocation());
        response.setCreatedAt(land.getCreatedAt());

        return response;
    }
}