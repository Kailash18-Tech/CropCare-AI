package com.cropcare.weather.exception;

import feign.FeignException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final String RATE_LIMIT_MESSAGE =
            "Weather provider daily rate limit exceeded. Please try again later.";
    private static final String PROVIDER_ERROR_MESSAGE =
            "Unable to retrieve weather data from the provider. Please try again later.";

    @ExceptionHandler(FeignException.TooManyRequests.class)
    public ResponseEntity<Map<String, Object>> handleTooManyRequests(
            FeignException.TooManyRequests exception) {

        return buildResponse(HttpStatus.TOO_MANY_REQUESTS, RATE_LIMIT_MESSAGE);
    }

    @ExceptionHandler(FeignException.class)
    public ResponseEntity<Map<String, Object>> handleFeignException(
            FeignException exception) {

        if (exception.status() == HttpStatus.TOO_MANY_REQUESTS.value()
                || exception.getCause() instanceof FeignException.TooManyRequests) {
            return buildResponse(HttpStatus.TOO_MANY_REQUESTS, RATE_LIMIT_MESSAGE);
        }

        return buildResponse(HttpStatus.BAD_GATEWAY, PROVIDER_ERROR_MESSAGE);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgument(
            IllegalArgumentException exception) {

        String message = exception.getMessage() != null
                ? exception.getMessage()
                : "Invalid weather request";

        HttpStatus status = message.startsWith("Location not found:")
                ? HttpStatus.NOT_FOUND
                : HttpStatus.BAD_REQUEST;

        return buildResponse(status, message);
    }

    private ResponseEntity<Map<String, Object>> buildResponse(
            HttpStatus status,
            String message) {

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", status.value());
        response.put("error", status.getReasonPhrase());
        response.put("message", message);

        return ResponseEntity.status(status).body(response);
    }
}
