package com.cropcare.disease.prediction;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

// @Service (Disabled in favor of HttpPredictionProvider)
public class MockPredictionProvider implements PredictionProvider {

    @Override
    public PredictionResult predict(MultipartFile image) {

        return new PredictionResult(
                "Tomato Late Blight",
                94.72
        );
    }
}