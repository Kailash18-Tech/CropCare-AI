package com.cropcare.weather;

import com.cropcare.weather.config.SecurityConfig;
import com.cropcare.weather.controller.WeatherController;
import com.cropcare.weather.dto.CurrentWeather;
import com.cropcare.weather.dto.WeatherResponse;
import com.cropcare.weather.exception.GlobalExceptionHandler;
import com.cropcare.weather.security.HeaderAuthenticationFilter;
import com.cropcare.weather.service.WeatherService;
import feign.FeignException;
import feign.Request;
import feign.RetryableException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.List;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = WeatherController.class)
@Import({SecurityConfig.class, HeaderAuthenticationFilter.class, GlobalExceptionHandler.class})
class WeatherErrorHandlingTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private WeatherService weatherService;

    private Request sampleRequest() {
        return Request.create(
                Request.HttpMethod.GET,
                "https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27",
                Collections.emptyMap(),
                null,
                StandardCharsets.UTF_8,
                null
        );
    }

    @Test
    void feignTooManyRequestsReturns429() throws Exception {
        FeignException tooManyRequests = new FeignException.TooManyRequests(
                "Daily API request limit exceeded",
                sampleRequest(),
                "{\"error\":true,\"reason\":\"Daily API request limit exceeded.\"}".getBytes(StandardCharsets.UTF_8),
                Collections.emptyMap()
        );
        when(weatherService.getWeatherByLocation("Chennai")).thenThrow(tooManyRequests);

        mockMvc.perform(get("/api/weather")
                        .param("location", "Chennai")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isTooManyRequests())
                .andExpect(jsonPath("$.status").value(429))
                .andExpect(jsonPath("$.error").value("Too Many Requests"))
                .andExpect(jsonPath("$.message").value("Weather provider daily rate limit exceeded. Please try again later."));
    }

    @Test
    void feignRetryableWrapping429Returns429() throws Exception {
        FeignException tooManyRequests = new FeignException.TooManyRequests(
                "Daily API request limit exceeded",
                sampleRequest(),
                null,
                Collections.emptyMap()
        );
        RetryableException retryable = new RetryableException(
                429,
                tooManyRequests.getMessage(),
                Request.HttpMethod.GET,
                tooManyRequests,
                (Long) null,
                sampleRequest()
        );
        when(weatherService.getWeatherByLocation("Chennai")).thenThrow(retryable);

        mockMvc.perform(get("/api/weather")
                        .param("location", "Chennai")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isTooManyRequests())
                .andExpect(jsonPath("$.status").value(429))
                .andExpect(jsonPath("$.message").value("Weather provider daily rate limit exceeded. Please try again later."));
    }

    @Test
    void otherFeignExceptionReturns502WithoutProviderDetails() throws Exception {
        FeignException serverError = new FeignException.InternalServerError(
                "internal-provider-secret-trace",
                sampleRequest(),
                "raw stack trace from provider".getBytes(StandardCharsets.UTF_8),
                Collections.emptyMap()
        );
        when(weatherService.getWeatherByLocation("Chennai")).thenThrow(serverError);

        mockMvc.perform(get("/api/weather")
                        .param("location", "Chennai")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isBadGateway())
                .andExpect(jsonPath("$.status").value(502))
                .andExpect(jsonPath("$.error").value("Bad Gateway"))
                .andExpect(jsonPath("$.message").value("Unable to retrieve weather data from the provider. Please try again later."))
                .andExpect(content().string(not(containsString("internal-provider-secret-trace"))))
                .andExpect(content().string(not(containsString("raw stack trace"))));
    }

    @Test
    void locationNotFoundReturns404() throws Exception {
        when(weatherService.getWeatherByLocation("InvalidCity"))
                .thenThrow(new IllegalArgumentException("Location not found: InvalidCity"));

        mockMvc.perform(get("/api/weather")
                        .param("location", "InvalidCity")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Location not found: InvalidCity"));
    }

    @Test
    void otherIllegalArgumentReturns400() throws Exception {
        when(weatherService.getWeatherByLocation("BadInput"))
                .thenThrow(new IllegalArgumentException("Coordinates out of range"));

        mockMvc.perform(get("/api/weather")
                        .param("location", "BadInput")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Coordinates out of range"));
    }

    @Test
    void weatherEndpointRemainsProtectedWithoutHeaders() throws Exception {
        mockMvc.perform(get("/api/weather").param("location", "Chennai"))
                .andExpect(status().isForbidden());
    }

    @Test
    void errorEndpointIsPermittedWithoutHeaders() throws Exception {
        mockMvc.perform(get("/error"))
                .andExpect(status().is(not(403)));
    }

    @Test
    void successfulWeatherResponseStructureUnchanged() throws Exception {
        CurrentWeather current = new CurrentWeather();
        current.setTemperature(32);
        current.setCondition("Sunny");
        WeatherResponse response = new WeatherResponse();
        response.setLocation("Chennai");
        response.setCurrent(current);
        response.setForecast(List.of());

        when(weatherService.getWeatherByLocation("Chennai")).thenReturn(response);

        mockMvc.perform(get("/api/weather")
                        .param("location", "Chennai")
                        .header("X-User-Id", "143")
                        .header("X-User-Role", "FARMER"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.location").value("Chennai"))
                .andExpect(jsonPath("$.current.temperature").value(32))
                .andExpect(jsonPath("$.current.condition").value("Sunny"))
                .andExpect(jsonPath("$.forecast").isArray());
    }
}
