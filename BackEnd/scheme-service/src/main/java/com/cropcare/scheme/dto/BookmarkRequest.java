package com.cropcare.scheme.dto;

public class BookmarkRequest {

    private Long farmerId;
    private Long schemeId;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public BookmarkRequest() {
    }


    // ==========================================
    // PARAMETERIZED CONSTRUCTOR
    // ==========================================

    public BookmarkRequest(
            Long farmerId,
            Long schemeId) {

        this.farmerId = farmerId;
        this.schemeId = schemeId;
    }


    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getFarmerId() {
        return farmerId;
    }

    public void setFarmerId(Long farmerId) {
        this.farmerId = farmerId;
    }


    public Long getSchemeId() {
        return schemeId;
    }

    public void setSchemeId(Long schemeId) {
        this.schemeId = schemeId;
    }
}