package com.cropcare.scheme.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "SCHEME_BOOKMARK")
public class SchemeBookmark {

    @Id
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "scheme_bookmark_seq"
    )
    @SequenceGenerator(
            name = "scheme_bookmark_seq",
            sequenceName = "SCHEME_BOOKMARK_SEQ",
            allocationSize = 1
    )
    @Column(name = "BOOKMARK_ID")
    private Long bookmarkId;

    @Column(
            name = "FARMER_ID",
            nullable = false
    )
    private Long farmerId;

    @Column(
            name = "SCHEME_ID",
            nullable = false
    )
    private Long schemeId;

    @Column(name = "CREATED_AT")
    private LocalDateTime createdAt;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public SchemeBookmark() {
    }


    // ==========================================
    // CONSTRUCTOR
    // ==========================================

    public SchemeBookmark(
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