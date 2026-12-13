package com.cropcare.seedlab.dto;

public class SeedLabResponse {

    private Long id;
    private String labName;
    private String district;
    private String location;
    private String address;
    private String labType;
    private String services;
    private String contact;
    private String status;
    private String locationUrl;

    public SeedLabResponse() {
    }

    public SeedLabResponse(Long id, String labName, String district,
                           String location, String address,
                           String labType, String services,
                           String contact, String status,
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