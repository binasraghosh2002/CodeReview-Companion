package com.binasra.codereview.service;

import com.binasra.codereview.dto.CreateReviewRequest;
import com.binasra.codereview.dto.PagedResponse;
import com.binasra.codereview.dto.ReviewResponse;
import com.binasra.codereview.dto.UpdateReviewRequest;

public interface ReviewService {

    ReviewResponse createReview(CreateReviewRequest request, String email);

    PagedResponse<ReviewResponse> getAllReviews(
            String email,
            int page,
            int size,
            String sortBy,
            String direction,
            String language,
            String status,
            String keyword);

    ReviewResponse getReviewById(Long id, String email);

    ReviewResponse updateReview(
            Long id,
            UpdateReviewRequest request,
            String email);

    void deleteReview(Long id, String email);
}