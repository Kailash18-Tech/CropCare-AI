package com.cropcare.scheme.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class GovernmentSchemeResponse {

    private Long schemeId;
    private String name;
    private String icon;
    private String category;
    private String description;
    private String benefit;
    private String eligibility;
    private String department;
    private String schemeType;
    private String state;
    private String documentsRequired;
    private String applicationProcess;
    private LocalDate lastDate;
    private String applyUrl;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public GovernmentSchemeResponse() {
    }


    // ==========================================
    // PARAMETERIZED CONSTRUCTOR
    // ==========================================

    public GovernmentSchemeResponse(
            Long schemeId,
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
            String status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.schemeId = schemeId;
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
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }


    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getSchemeId() {
        return schemeId;
    }

    public void setSchemeId(Long schemeId) {
        this.schemeId = schemeId;
    }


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


    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }


    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}