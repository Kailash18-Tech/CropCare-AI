package com.cropcare.scheme.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cropcare.scheme.dto.BookmarkRequest;
import com.cropcare.scheme.dto.BookmarkResponse;
import com.cropcare.scheme.entity.SchemeBookmark;
import com.cropcare.scheme.repository.SchemeBookmarkRepository;

@Service
public class SchemeBookmarkService {

    private final SchemeBookmarkRepository bookmarkRepository;

    public SchemeBookmarkService(
            SchemeBookmarkRepository bookmarkRepository) {

        this.bookmarkRepository = bookmarkRepository;
    }


    // ==========================================
    // ADD BOOKMARK
    // ==========================================

    @Transactional
    public BookmarkResponse addBookmark(
            BookmarkRequest request) {

        boolean exists =
                bookmarkRepository.existsByFarmerIdAndSchemeId(
                        request.getFarmerId(),
                        request.getSchemeId()
                );

        if (exists) {
            throw new IllegalStateException(
                    "Scheme is already bookmarked"
            );
        }

        SchemeBookmark bookmark =
                new SchemeBookmark();

        bookmark.setFarmerId(
                request.getFarmerId()
        );

        bookmark.setSchemeId(
                request.getSchemeId()
        );

        SchemeBookmark savedBookmark =
                bookmarkRepository.save(bookmark);

        return mapToResponse(savedBookmark);
    }


    // ==========================================
    // GET FARMER BOOKMARKS
    // ==========================================

    public List<BookmarkResponse> getFarmerBookmarks(
            Long farmerId) {

        return bookmarkRepository
                .findByFarmerId(farmerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ==========================================
    // CHECK BOOKMARK
    // ==========================================

    public boolean isBookmarked(
            Long farmerId,
            Long schemeId) {

        return bookmarkRepository
                .existsByFarmerIdAndSchemeId(
                        farmerId,
                        schemeId
                );
    }


    // ==========================================
    // REMOVE BOOKMARK
    // ==========================================

    @Transactional
    public void removeBookmark(
            Long farmerId,
            Long schemeId) {

        boolean exists =
                bookmarkRepository
                        .existsByFarmerIdAndSchemeId(
                                farmerId,
                                schemeId
                        );

        if (!exists) {
            throw new IllegalStateException(
                    "Bookmark does not exist"
            );
        }

        bookmarkRepository.deleteByFarmerIdAndSchemeId(
                farmerId,
                schemeId
        );
    }


    // ==========================================
    // ENTITY → RESPONSE
    // ==========================================

    private BookmarkResponse mapToResponse(
            SchemeBookmark bookmark) {

        return new BookmarkResponse(
                bookmark.getBookmarkId(),
                bookmark.getFarmerId(),
                bookmark.getSchemeId(),
                bookmark.getCreatedAt()
        );
    }
}