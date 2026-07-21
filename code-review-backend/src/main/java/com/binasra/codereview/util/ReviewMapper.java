package com.binasra.codereview.util;

import com.binasra.codereview.dto.ReviewResponse;
import com.binasra.codereview.entity.Review;

public class ReviewMapper {

    private ReviewMapper() {
        // Prevent instantiation
    }

    public static ReviewResponse toResponse(Review review) {

        if (review == null) {
            return null;
        }

        return ReviewResponse.builder()
                .id(review.getId())
                .title(review.getTitle())
                .codeSnippet(review.getCodeSnippet())
                .language(review.getLanguage())
                .description(review.getDescription())
                .status(review.getStatus())
                .createdAt(review.getCreatedAt())
                .updatedAt(review.getUpdatedAt())
                .build();
    }
}