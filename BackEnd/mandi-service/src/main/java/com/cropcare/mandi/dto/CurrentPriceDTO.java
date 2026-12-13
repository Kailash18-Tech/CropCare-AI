package com.cropcare.mandi.dto;

public class CurrentPriceDTO {
    private Long id;
    private String crop;
    private String price;
    private String change;
    private String changeType;

    public CurrentPriceDTO(Long id, String crop, String price, String change, String changeType) {
        this.id = id;
        this.crop = crop;
        this.price = price;
        this.change = change;
        this.changeType = changeType;
    }

    public Long getId() { return id; }
    public String getCrop() { return crop; }
    public String getPrice() { return price; }
    public String getChange() { return change; }
    public String getChangeType() { return changeType; }
}
