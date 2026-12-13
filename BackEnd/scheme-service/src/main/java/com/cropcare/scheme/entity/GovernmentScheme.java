package com.cropcare.scheme.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "GOVERNMENT_SCHEME")
public class GovernmentScheme {

    @Id
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "scheme_seq"
    )
    @SequenceGenerator(
            name = "scheme_seq",
            sequenceName = "SCHEME_SEQ",
            allocationSize = 1
    )
    @Column(name = "SCHEME_ID")
    private Long schemeId;

    @Column(
            name = "NAME",
            nullable = false,
            length = 200
    )
    private String name;

    @Column(
            name = "ICON",
            length = 50
    )
    private String icon;

    @Column(
            name = "CATEGORY",
            nullable = false,
            length = 100
    )
    private String category;

    @Column(
            name = "DESCRIPTION",
            length = 2000
    )
    private String description;

    @Column(
            name = "BENEFIT",
            length = 1000
    )
    private String benefit;

    @Column(
            name = "ELIGIBILITY",
            length = 2000
    )
    private String eligibility;

    @Column(
            name = "DEPARTMENT",
            length = 200
    )
    private String department;

    @Column(
            name = "SCHEME_TYPE",
            length = 50
    )
    private String schemeType;

    @Column(
            name = "STATE",
            length = 100
    )
    private String state;

    @Column(
            name = "DOCUMENTS_REQUIRED",
            length = 2000
    )
    private String documentsRequired;

    @Column(
            name = "APPLICATION_PROCESS",
            length = 3000
    )
    private String applicationProcess;

    @Column(name = "LAST_DATE")
    private LocalDate lastDate;

    @Column(
            name = "APPLY_URL",
            length = 1000
    )
    private String applyUrl;

    @Column(
            name = "STATUS",
            nullable = false,
            length = 30
    )
    private String status;

    @Column(name = "CREATED_AT")
    private LocalDateTime createdAt;

    @Column(name = "UPDATED_AT")
    private LocalDateTime updatedAt;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public GovernmentScheme() {
    }


    // ==========================================
    // PARAMETERIZED CONSTRUCTOR
    // ==========================================

    public GovernmentScheme(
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
    // PRE PERSIST
    // ==========================================

    @PrePersist
    public void onCreate() {

        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();

        if (status == null || status.isBlank()) {
            status = "ACTIVE";
        }
    }


    // ==========================================
    // PRE UPDATE
    // ==========================================

    @PreUpdate
    public void onUpdate() {

        updatedAt = LocalDateTime.now();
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