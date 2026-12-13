package com.cropcare.seedlab.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "SEED_LABS")
public class SeedLab {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String labName;

    @Column(nullable = false, length = 100)
    private String district;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(length = 500)
    private String address;

    @Column(length = 100)
    private String labType;

    @Column(length = 500)
    private String services;

    @Column(length = 50)
    private String contact;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(length = 1000)
    private String locationUrl;

    public SeedLab() {
    }

    public SeedLab(Long id, String labName, String district,
                   String location, String address, String labType,
                   String services, String contact, String status,
                   String locationUrl) {

        this.id = id;
        this.labName = labName;
        this.district = district;
        this.location = location;
        this.address = address;
        this.labType = labType;
        this.services = services;
        this.contact = contact;
        this.status = status;
        this.locationUrl = locationUrl;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLabName() {
        return labName;
    }

    public void setLabName(String labName) {
        this.labName = labName;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getLabType() {
        return labType;
    }

    public void setLabType(String labType) {
        this.labType = labType;
    }

    public String getServices() {
        return services;
    }

    public void setServices(String services) {
        this.services = services;
    }

    public String getContact() {
        return contact;
    }

    public void setContact(String contact) {
        this.contact = contact;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getLocationUrl() {
        return locationUrl;
    }

    public void setLocationUrl(String locationUrl) {
        this.locationUrl = locationUrl;
    }
}