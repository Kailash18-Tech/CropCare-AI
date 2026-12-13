package com.cropcare.disease.prediction;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Primary;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
@Primary
public class HttpPredictionProvider implements PredictionProvider {

    private static final Logger logger = LoggerFactory.getLogger(HttpPredictionProvider.class);

    private final RestTemplate restTemplate;

    @Value("${ai.service.url:http://localhost:8090}")
    private String aiServiceUrl;

    public HttpPredictionProvider(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public PredictionResult predict(MultipartFile image) {
        String endpointUrl = aiServiceUrl + "/api/ai/predict";
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();

            // Fix: Use ByteArrayResource and override getFilename() to ensure it's not null/empty
            ByteArrayResource resource = new ByteArrayResource(image.getBytes()) {
                @Override
                public String getFilename() {
                    String originalFilename = image.getOriginalFilename();
                    return (originalFilename != null && !originalFilename.trim().isEmpty()) ? originalFilename : "upload.jpg";
                }
            };

            body.add("file", resource);

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

            logger.info("Calling Python AI Service at {} with filename: {}", endpointUrl, resource.getFilename());

            ResponseEntity<Map> response = restTemplate.postForEntity(
                    endpointUrl,
                    requestEntity,
                    Map.class
            );

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> responseBody = response.getBody();
                String diseaseName = (String) responseBody.get("prediction");
                Double confidence = ((Number) responseBody.get("confidence")).doubleValue();
                logger.info("AI Service returned SUCCESS: prediction={}, confidence={}", diseaseName, confidence);
                return new PredictionResult(diseaseName, confidence);
            } else {
                logger.error("AI Service returned non-2xx successful response: {}", response.getStatusCode());
                throw new AiServiceUnavailableException("AI Service returned an error: " + response.getStatusCode());
            }

        } catch (HttpStatusCodeException e) {
            logger.error("AI Service returned HTTP error: status={}, responseBody={}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new AiServiceUnavailableException("AI Service is temporarily unavailable. Please try again later.");
        } catch (RestClientException e) {
            logger.error("Failed to connect or timeout calling AI Service at {}: {}", endpointUrl, e.getMessage());
            throw new AiServiceUnavailableException("AI Service is temporarily unavailable. Please try again later.");
        } catch (IOException e) {
            logger.error("Failed to read bytes from uploaded image: {}", e.getMessage());
            throw new AiServiceUnavailableException("AI Service is temporarily unavailable. Please try again later.");
        }
    }
}
