package com.cropcare.disease.prediction;

import org.springframework.web.multipart.MultipartFile;

public interface PredictionProvider {

    PredictionResult predict(MultipartFile image);
}