package com.binasra.codereview.controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.binasra.codereview.dto.CreateReviewRequest;
import com.binasra.codereview.dto.PagedResponse;
import com.binasra.codereview.dto.ReviewResponse;
import com.binasra.codereview.dto.UpdateReviewRequest;
import com.binasra.codereview.service.ReviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // Create Review
    @PostMapping
    public ResponseEntity<ReviewResponse> createReview(
            @Valid @RequestBody CreateReviewRequest request,
            Principal principal) {

        ReviewResponse review = reviewService.createReview(
                request,
                principal.getName());

        return ResponseEntity.ok(review);
    }

    // Get All Reviews (Paginated + Sorting + Filtering)
    @GetMapping
    public ResponseEntity<PagedResponse<ReviewResponse>> getAllReviews(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "5") int size,

            @RequestParam(defaultValue = "createdAt") String sortBy,

            @RequestParam(defaultValue = "desc") String direction,

            @RequestParam(required = false) String language,

            @RequestParam(required = false) String status,

            @RequestParam(required = false) String keyword,

            Principal principal) {

        return ResponseEntity.ok(
                reviewService.getAllReviews(
                        principal.getName(),
                        page,
                        size,
                        sortBy,
                        direction,
                        language,
                        status,
                        keyword));
    }

    // Get Review by ID
    @GetMapping("/{id}")
    public ResponseEntity<ReviewResponse> getReviewById(
            @PathVariable Long id,
            Principal principal) {

        return ResponseEntity.ok(
                reviewService.getReviewById(id, principal.getName()));
    }

    // Update Review
    @PutMapping("/{id}")
    public ResponseEntity<ReviewResponse> updateReview(
            @PathVariable Long id,
            @Valid @RequestBody UpdateReviewRequest request,
            Principal principal) {

        return ResponseEntity.ok(
                reviewService.updateReview(
                        id,
                        request,
                        principal.getName()));
    }

    // Delete Review
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReview(
            @PathVariable Long id,
            Principal principal) {

        reviewService.deleteReview(id, principal.getName());

        return ResponseEntity.ok("Review deleted successfully");
    }
}