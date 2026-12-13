package com.cropcare.weather.dto;

public class CurrentWeather {
    private Integer temperature;
    private Integer feelsLike;
    private String condition;
    private String icon;
    private Integer humidity;
    private Integer wind;
    private Integer rainChance;

    public Integer getTemperature() {
        return temperature;
    }

    public void setTemperature(Integer temperature) {
        this.temperature = temperature;
    }

    public Integer getFeelsLike() {
        return feelsLike;
    }

    public void setFeelsLike(Integer feelsLike) {
        this.feelsLike = feelsLike;
    }

    public String getCondition() {
        return condition;
    }

    public void setCondition(String condition) {
        this.condition = condition;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public Integer getHumidity() {
        return humidity;
    }

    public void setHumidity(Integer humidity) {
        this.humidity = humidity;
    }

    public Integer getWind() {
        return wind;
    }

    public void setWind(Integer wind) {
        this.wind = wind;
    }

    public Integer getRainChance() {
        return rainChance;
    }

    public void setRainChance(Integer rainChance) {
        this.rainChance = rainChance;
    }
}
