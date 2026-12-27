package com.cropcare.mandi.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "MANDI_PRICES")
public class MandiPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "MARKET_ID", nullable = false)
    private MandiMarket market;

    @Column(nullable = false)
    private String cropName;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private LocalDate priceDate;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public MandiMarket getMarket() {
        return market;
    }

    public void setMarket(MandiMarket market) {
        this.market = market;
    }

    public String getCropName() {
        return cropName;
    }

    public void setCropName(String cropName) {
        this.cropName = cropName;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public LocalDate getPriceDate() {
        return priceDate;
    }

    public void setPriceDate(LocalDate priceDate) {
        this.priceDate = priceDate;
    }
}
