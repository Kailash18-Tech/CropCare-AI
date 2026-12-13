package com.cropcare.farmer.service;

import com.cropcare.farmer.dto.CropRequest;
import com.cropcare.farmer.dto.CropResponse;
import com.cropcare.farmer.entity.Crop;
import com.cropcare.farmer.entity.Farmer;
import com.cropcare.farmer.entity.Land;
import com.cropcare.farmer.exception.CropNotFoundException;
import com.cropcare.farmer.exception.FarmerNotFoundException;
import com.cropcare.farmer.exception.LandNotFoundException;
import com.cropcare.farmer.repository.CropRepository;
import com.cropcare.farmer.repository.FarmerRepository;
import com.cropcare.farmer.repository.LandRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CropService {

    private final CropRepository cropRepository;
    private final FarmerRepository farmerRepository;
    private final LandRepository landRepository;

    public CropService(
            CropRepository cropRepository,
            FarmerRepository farmerRepository,
            LandRepository landRepository) {

        this.cropRepository = cropRepository;
        this.farmerRepository = farmerRepository;
        this.landRepository = landRepository;
    }

    public CropResponse createCrop(
            Long farmerId,
            Long landId,
            CropRequest request) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                    new FarmerNotFoundException(
                        "Farmer not found with ID: " + farmerId
                    )
                );

        Land land = landRepository.findById(landId)
                .orElseThrow(() ->
                    new LandNotFoundException(
                        "Land not found with ID: " + landId
                    )
                );

        if (!land.getFarmer().getFarmerId().equals(farmerId)) {
            throw new IllegalArgumentException(
                "Land does not belong to the specified farmer"
            );
        }

        Crop crop = new Crop();

        crop.setFarmer(farmer);
        crop.setLand(land);
        crop.setCropName(request.getCropName());
        crop.setCropVariety(request.getCropVariety());
        crop.setSowingDate(request.getSowingDate());
        crop.setExpectedHarvestDate(
            request.getExpectedHarvestDate()
        );
        crop.setSeason(request.getSeason());

        Crop savedCrop = cropRepository.save(crop);

        return mapToResponse(savedCrop);
    }

    @Transactional(readOnly = true)
    public List<CropResponse> getCropsByLand(Long landId) {

        if (!landRepository.existsById(landId)) {
            throw new LandNotFoundException(
                "Land not found with ID: " + landId
            );
        }

        return cropRepository.findByLandLandId(landId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<CropResponse> getCropsByFarmer(Long farmerId) {

        if (!farmerRepository.existsById(farmerId)) {
            throw new FarmerNotFoundException(
                "Farmer not found with ID: " + farmerId
            );
        }

        return cropRepository.findByFarmerFarmerId(farmerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public CropResponse getCropById(Long cropId) {

        Crop crop = cropRepository.findById(cropId)
                .orElseThrow(() ->
                    new CropNotFoundException(
                        "Crop not found with ID: " + cropId
                    )
                );

        return mapToResponse(crop);
    }

    public CropResponse updateCrop(
            Long cropId,
            CropRequest request) {

        Crop crop = cropRepository.findById(cropId)
                .orElseThrow(() ->
                    new CropNotFoundException(
                        "Crop not found with ID: " + cropId
                    )
                );

        crop.setCropName(request.getCropName());
        crop.setCropVariety(request.getCropVariety());
        crop.setSowingDate(request.getSowingDate());
        crop.setExpectedHarvestDate(
            request.getExpectedHarvestDate()
        );
        crop.setSeason(request.getSeason());

        Crop updatedCrop = cropRepository.save(crop);

        return mapToResponse(updatedCrop);
    }

    public void deleteCrop(Long cropId) {

        Crop crop = cropRepository.findById(cropId)
                .orElseThrow(() ->
                    new CropNotFoundException(
                        "Crop not found with ID: " + cropId
                    )
                );

        cropRepository.delete(crop);
    }

    private CropResponse mapToResponse(Crop crop) {

        CropResponse response = new CropResponse();

        response.setCropId(crop.getCropId());
        response.setFarmerId(crop.getFarmer().getFarmerId());
        response.setLandId(crop.getLand().getLandId());
        response.setCropName(crop.getCropName());
        response.setCropVariety(crop.getCropVariety());
        response.setSowingDate(crop.getSowingDate());
        response.setExpectedHarvestDate(
            crop.getExpectedHarvestDate()
        );
        response.setSeason(crop.getSeason());

        return response;
    }
}