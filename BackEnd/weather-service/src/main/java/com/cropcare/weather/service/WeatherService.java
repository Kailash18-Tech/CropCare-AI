package com.cropcare.weather.service;

import com.cropcare.weather.client.GeocodingClient;
import com.cropcare.weather.client.GeocodingResponse;
import com.cropcare.weather.client.OpenMeteoClient;
import com.cropcare.weather.client.OpenMeteoResponse;
import com.cropcare.weather.dto.CurrentWeather;
import com.cropcare.weather.dto.ForecastWeather;
import com.cropcare.weather.dto.WeatherResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class WeatherService {

    private final GeocodingClient geocodingClient;
    private final OpenMeteoClient openMeteoClient;

    public WeatherService(GeocodingClient geocodingClient, OpenMeteoClient openMeteoClient) {
        this.geocodingClient = geocodingClient;
        this.openMeteoClient = openMeteoClient;
    }

    public WeatherResponse getWeatherByLocation(String locationName) {
        GeocodingResponse geocodingResponse = geocodingClient.searchLocation(locationName, 1);
        if (geocodingResponse.getResults() == null || geocodingResponse.getResults().isEmpty()) {
            throw new IllegalArgumentException("Location not found: " + locationName);
        }

        GeocodingResponse.GeocodingResult result = geocodingResponse.getResults().get(0);
        return getWeatherByCoordinates(result.getLatitude(), result.getLongitude(), locationName);
    }

    public WeatherResponse getWeatherByCoordinates(double latitude, double longitude, String locationName) {
        String currentParams = "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m";
        String dailyParams = "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max";

        OpenMeteoResponse meteoResponse = openMeteoClient.getForecast(latitude, longitude, currentParams, dailyParams, "auto");

        WeatherResponse response = new WeatherResponse();
        response.setLocation(locationName != null ? locationName : "My Location");

        // Map current weather
        CurrentWeather current = new CurrentWeather();
        if (meteoResponse.getCurrent() != null) {
            current.setTemperature(safeDoubleToInt(meteoResponse.getCurrent().getTemperature()));
            current.setFeelsLike(safeDoubleToInt(meteoResponse.getCurrent().getFeelsLike()));
            current.setHumidity(meteoResponse.getCurrent().getHumidity());
            current.setWind(safeDoubleToInt(meteoResponse.getCurrent().getWindSpeed()));
            current.setRainChance(meteoResponse.getCurrent().getRainChance());

            Integer code = meteoResponse.getCurrent().getWeatherCode();
            current.setCondition(mapWeatherCondition(code));
            current.setIcon(mapWeatherIcon(code));
        }
        response.setCurrent(current);

        // Map daily forecast
        List<ForecastWeather> forecastList = new ArrayList<>();
        if (meteoResponse.getDaily() != null) {
            OpenMeteoResponse.Daily daily = meteoResponse.getDaily();
            int days = daily.getTime() != null ? daily.getTime().size() : 0;

            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM d");

            for (int i = 0; i < days; i++) {
                ForecastWeather fw = new ForecastWeather();

                String dateStr = daily.getTime().get(i);
                LocalDate date = LocalDate.parse(dateStr);

                if (i == 0) {
                    fw.setDay("Today");
                } else if (i == 1) {
                    fw.setDay("Tomorrow");
                } else {
                    // Day of week e.g. "Wednesday"
                    String dayName = date.getDayOfWeek().name();
                    fw.setDay(dayName.substring(0, 1).toUpperCase() + dayName.substring(1).toLowerCase());
                }
                fw.setDate(date.format(formatter));

                Integer code = daily.getWeatherCode().get(i);
                fw.setCondition(mapWeatherCondition(code));
                fw.setIcon(mapWeatherIcon(code));

                // Calculate average temperature
                Double max = daily.getTemperatureMax().get(i);
                Double min = daily.getTemperatureMin().get(i);
                fw.setHigh(safeDoubleToInt(max));
                fw.setLow(safeDoubleToInt(min));
                if (max != null && min != null) {
                    fw.setTemperature(safeDoubleToInt((max + min) / 2));
                }

                fw.setRainChance(daily.getRainChanceMax().get(i));

                forecastList.add(fw);
            }
        }
        response.setForecast(forecastList);

        return response;
    }

    private Integer safeDoubleToInt(Double value) {
        if (value == null) return null;
        return (int) Math.round(value);
    }

    private String mapWeatherCondition(Integer code) {
        if (code == null) return "Unknown";
        if (code == 0) return "Sunny";
        if (code == 1 || code == 2 || code == 3) return "Partly Cloudy";
        if (code == 45 || code == 48) return "Fog";
        if (code == 51 || code == 53 || code == 55) return "Light Rain";
        if (code == 56 || code == 57) return "Freezing Drizzle";
        if (code == 61 || code == 63 || code == 65) return "Rainy";
        if (code == 66 || code == 67) return "Freezing Rain";
        if (code == 71 || code == 73 || code == 75 || code == 77) return "Snow";
        if (code == 80 || code == 81 || code == 82) return "Showers";
        if (code == 95 || code == 96 || code == 99) return "Thunderstorm";
        return "Unknown";
    }

    private String mapWeatherIcon(Integer code) {
        if (code == null) return "❓";
        if (code == 0) return "☀️";
        if (code == 1 || code == 2 || code == 3) return "🌤️";
        if (code == 45 || code == 48) return "🌫️";
        if (code == 51 || code == 53 || code == 55) return "🌦️";
        if (code == 56 || code == 57) return "🌧️";
        if (code == 61 || code == 63 || code == 65) return "🌧️";
        if (code == 66 || code == 67) return "🌧️";
        if (code == 71 || code == 73 || code == 75 || code == 77) return "❄️";
        if (code == 80 || code == 81 || code == 82) return "🌦️";
        if (code == 95 || code == 96 || code == 99) return "⛈️";
        return "⛅";
    }
}
