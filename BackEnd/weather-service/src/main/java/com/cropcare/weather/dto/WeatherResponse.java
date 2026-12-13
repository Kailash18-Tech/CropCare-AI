package com.cropcare.weather.dto;

import java.util.List;

public class WeatherResponse {
    private CurrentWeather current;
    private List<ForecastWeather> forecast;
    private String location;

    public CurrentWeather getCurrent() {
        return current;
    }

    public void setCurrent(CurrentWeather current) {
        this.current = current;
    }

    public List<ForecastWeather> getForecast() {
        return forecast;
    }

    public void setForecast(List<ForecastWeather> forecast) {
        this.forecast = forecast;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
