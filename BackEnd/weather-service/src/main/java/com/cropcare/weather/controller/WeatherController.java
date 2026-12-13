package com.cropcare.weather.controller;

import com.cropcare.weather.dto.WeatherResponse;
import com.cropcare.weather.service.WeatherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public ResponseEntity<WeatherResponse> getWeather(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon) {

        if (lat != null && lon != null) {
            return ResponseEntity.ok(weatherService.getWeatherByCoordinates(lat, lon, location != null ? location : "My Location"));
        } else if (location != null && !location.isEmpty()) {
            return ResponseEntity.ok(weatherService.getWeatherByLocation(location));
        } else {
            return ResponseEntity.badRequest().build();
        }
    }
}
