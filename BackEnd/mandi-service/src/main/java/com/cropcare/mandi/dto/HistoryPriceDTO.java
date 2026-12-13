package com.cropcare.mandi.dto;

public class HistoryPriceDTO {
    private Long id;
    private String date;
    private String price;
    private String change;
    private String changeType;

    public HistoryPriceDTO(Long id, String date, String price, String change, String changeType) {
        this.id = id;
        this.date = date;
        this.price = price;
        this.change = change;
        this.changeType = changeType;
    }

    public Long getId() { return id; }
    public String getDate() { return date; }
    public String getPrice() { return price; }
    public String getChange() { return change; }
    public String getChangeType() { return changeType; }
}
