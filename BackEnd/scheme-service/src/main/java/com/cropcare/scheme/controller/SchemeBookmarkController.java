package com.cropcare.scheme.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.cropcare.scheme.dto.BookmarkRequest;
import com.cropcare.scheme.dto.BookmarkResponse;
import com.cropcare.scheme.service.SchemeBookmarkService;

@RestController
@RequestMapping("/api/schemes/bookmarks")
public class SchemeBookmarkController {

    private final SchemeBookmarkService bookmarkService;

    public SchemeBookmarkController(
            SchemeBookmarkService bookmarkService) {

        this.bookmarkService = bookmarkService;
    }

    // ADD BOOKMARK
    @PostMapping
    public ResponseEntity<BookmarkResponse>
    addBookmark(
            @Valid @RequestBody
            BookmarkRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        bookmarkService.addBookmark(request)
                );
    }

    // GET FARMER BOOKMARKS
    @GetMapping("/{farmerId}")
    public ResponseEntity<List<BookmarkResponse>>
    getFarmerBookmarks(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                bookmarkService.getFarmerBookmarks(
                        farmerId
                )
        );
    }

    // CHECK BOOKMARK
    @GetMapping("/{farmerId}/{schemeId}")
    public ResponseEntity<Boolean>
    isBookmarked(
            @PathVariable Long farmerId,
            @PathVariable Long schemeId) {

        return ResponseEntity.ok(
                bookmarkService.isBookmarked(
                        farmerId,
                        schemeId
                )
        );
    }

    // REMOVE BOOKMARK
    @DeleteMapping("/{farmerId}/{schemeId}")
    public ResponseEntity<Void>
    removeBookmark(
            @PathVariable Long farmerId,
            @PathVariable Long schemeId) {

        bookmarkService.removeBookmark(
                farmerId,
                schemeId
        );

        return ResponseEntity.noContent().build();
    }
}