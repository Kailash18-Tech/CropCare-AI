package com.cropcare.disease.util;

import com.cropcare.disease.exception.InvalidImageException;
import org.springframework.web.multipart.MultipartFile;

import java.util.Set;

public final class ImageValidationUtil {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg",
            "image/png",
            "image/jpg"
    );

    private ImageValidationUtil() {
    }

    public static void validate(MultipartFile image) {

        if (image == null || image.isEmpty()) {
            throw new InvalidImageException("Disease image is required");
        }

        if (image.getSize() > MAX_FILE_SIZE) {
            throw new InvalidImageException(
                    "Image size must not exceed 5 MB"
            );
        }

        String contentType = image.getContentType();

        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new InvalidImageException(
                    "Only JPG, JPEG and PNG images are allowed"
            );
        }
    }
}