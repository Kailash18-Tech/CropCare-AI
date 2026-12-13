package com.cropcare.scheme.dto;

import java.time.LocalDateTime;

public class BookmarkResponse {

    private Long bookmarkId;
    private Long farmerId;
    private Long schemeId;
    private LocalDateTime createdAt;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public BookmarkResponse() {
    }


    // ==========================================
    // PARAMETERIZED CONSTRUCTOR
    // ==========================================

    public BookmarkResponse(
            Long bookmarkId,
            Long farmerId,
            Long schemeId,
            LocalDateTime createdAt) {

        this.bookmarkId = bookmarkId;
        this.farmerId = farmerId;
        this.schemeId = schemeId;
        this.createdAt = createdAt;
    }


    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getBookmarkId() {
        return bookmarkId;
    }

    public void setBookmarkId(Long bookmarkId) {
        this.bookmarkId = bookmarkId;
    }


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


    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}