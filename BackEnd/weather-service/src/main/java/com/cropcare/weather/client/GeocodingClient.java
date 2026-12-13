package com.cropcare.weather.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "geocodingClient", url = "https://geocoding-api.open-meteo.com/v1")
public interface GeocodingClient {

    @GetMapping("/search")
    GeocodingResponse searchLocation(@RequestParam("name") String name, @RequestParam("count") int count);
}
