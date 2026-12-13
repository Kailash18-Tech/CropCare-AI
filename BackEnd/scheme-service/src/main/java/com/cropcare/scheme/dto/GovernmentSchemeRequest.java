package com.cropcare.scheme.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;

public class GovernmentSchemeRequest {

    @NotBlank(message = "Scheme name is required")
    private String name;

    private String icon;

    @NotBlank(message = "Category is required")
    private String category;

    private String description;

    private String benefit;

    @NotBlank(message = "Eligibility is required")
    private String eligibility;

    private String department;

    private String schemeType;

    private String state;

    private String documentsRequired;

    private String applicationProcess;

    private LocalDate lastDate;

    private String applyUrl;

    private String status;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public GovernmentSchemeRequest() {
    }


    // ==========================================
    // PARAMETERIZED CONSTRUCTOR
    // ==========================================

    public GovernmentSchemeRequest(
            String name,
            String icon,
            String category,
            String description,
            String benefit,
            String eligibility,
            String department,
            String schemeType,
            String state,
            String documentsRequired,
            String applicationProcess,
            LocalDate lastDate,
            String applyUrl,
            String status) {

        this.name = name;
        this.icon = icon;
        this.category = category;
        this.description = description;
        this.benefit = benefit;
        this.eligibility = eligibility;
        this.department = department;
        this.schemeType = schemeType;
        this.state = state;
        this.documentsRequired = documentsRequired;
        this.applicationProcess = applicationProcess;
        this.lastDate = lastDate;
        this.applyUrl = applyUrl;
        this.status = status;
    }


    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }


    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }


    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }


    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }


    public String getBenefit() {
        return benefit;
    }

    public void setBenefit(String benefit) {
        this.benefit = benefit;
    }


    public String getEligibility() {
        return eligibility;
    }

    public void setEligibility(String eligibility) {
        this.eligibility = eligibility;
    }


    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }


    public String getSchemeType() {
        return schemeType;
    }

    public void setSchemeType(String schemeType) {
        this.schemeType = schemeType;
    }


    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }


    public String getDocumentsRequired() {
        return documentsRequired;
    }

    public void setDocumentsRequired(String documentsRequired) {
        this.documentsRequired = documentsRequired;
    }


    public String getApplicationProcess() {
        return applicationProcess;
    }

    public void setApplicationProcess(String applicationProcess) {
        this.applicationProcess = applicationProcess;
    }


    public LocalDate getLastDate() {
        return lastDate;
    }

    public void setLastDate(LocalDate lastDate) {
        this.lastDate = lastDate;
    }


    public String getApplyUrl() {
        return applyUrl;
    }

    public void setApplyUrl(String applyUrl) {
        this.applyUrl = applyUrl;
    }


    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}