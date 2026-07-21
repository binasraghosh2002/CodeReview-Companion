package com.binasra.codereview.serviceimpl;

import java.time.LocalDateTime;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.binasra.codereview.dto.CreateReviewRequest;
import com.binasra.codereview.dto.PagedResponse;
import com.binasra.codereview.dto.ReviewResponse;
import com.binasra.codereview.dto.UpdateReviewRequest;
import com.binasra.codereview.entity.Review;
import com.binasra.codereview.entity.User;
import com.binasra.codereview.exception.ReviewNotFoundException;
import com.binasra.codereview.exception.UserNotFoundException;
import com.binasra.codereview.repository.ReviewRepository;
import com.binasra.codereview.repository.UserRepository;
import com.binasra.codereview.service.ReviewService;
import com.binasra.codereview.specification.ReviewSpecification;
import com.binasra.codereview.util.ReviewMapper;

@Service
public class ReviewServiceImpl implements ReviewService {

        private final ReviewRepository reviewRepository;
        private final UserRepository userRepository;

        public ReviewServiceImpl(ReviewRepository reviewRepository,
                        UserRepository userRepository) {
                this.reviewRepository = reviewRepository;
                this.userRepository = userRepository;
        }

        @Override
        public ReviewResponse createReview(CreateReviewRequest request, String email) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UserNotFoundException("User not found"));

                Review review = Review.builder()
                                .title(request.getTitle())
                                .codeSnippet(request.getCodeSnippet())
                                .language(request.getLanguage())
                                .description(request.getDescription())
                                .status("PENDING")
                                .createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now())
                                .user(user)
                                .build();

                Review savedReview = reviewRepository.save(review);

                return ReviewMapper.toResponse(savedReview);
        }

        @Override
        public PagedResponse<ReviewResponse> getAllReviews(
                        String email,
                        int page,
                        int size,
                        String sortBy,
                        String direction,
                        String language,
                        String status,
                        String keyword) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UserNotFoundException("User not found"));

                Sort sort = direction.equalsIgnoreCase("desc")
                                ? Sort.by(sortBy).descending()
                                : Sort.by(sortBy).ascending();

                Pageable pageable = PageRequest.of(page, size, sort);

                Specification<Review> specification = Specification
                                .where(ReviewSpecification.hasUser(user))
                                .and(ReviewSpecification.hasLanguage(language))
                                .and(ReviewSpecification.hasStatus(status))
                                .and(ReviewSpecification.containsKeyword(keyword));

                Page<Review> reviewPage = reviewRepository.findAll(specification, pageable);

                return PagedResponse.<ReviewResponse>builder()
                                .content(reviewPage.getContent()
                                                .stream()
                                                .map(ReviewMapper::toResponse)
                                                .toList())
                                .page(reviewPage.getNumber())
                                .size(reviewPage.getSize())
                                .totalElements(reviewPage.getTotalElements())
                                .totalPages(reviewPage.getTotalPages())
                                .last(reviewPage.isLast())
                                .build();
        }

        @Override
        public ReviewResponse getReviewById(Long id, String email) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UserNotFoundException("User not found"));

                Review review = reviewRepository.findByIdAndUser(id, user)
                                .orElseThrow(() -> new ReviewNotFoundException("Review not found"));

                return ReviewMapper.toResponse(review);
        }

        @Override
        public ReviewResponse updateReview(
                        Long id,
                        UpdateReviewRequest request,
                        String email) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UserNotFoundException("User not found"));

                Review review = reviewRepository.findByIdAndUser(id, user)
                                .orElseThrow(() -> new ReviewNotFoundException("Review not found"));

                review.setTitle(request.getTitle());
                review.setCodeSnippet(request.getCodeSnippet());
                review.setLanguage(request.getLanguage());
                review.setDescription(request.getDescription());
                review.setStatus(request.getStatus());
                review.setUpdatedAt(LocalDateTime.now());

                Review updatedReview = reviewRepository.save(review);

                return ReviewMapper.toResponse(updatedReview);
        }

        @Override
        public void deleteReview(Long id, String email) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new UserNotFoundException("User not found"));

                Review review = reviewRepository.findByIdAndUser(id, user)
                                .orElseThrow(() -> new ReviewNotFoundException("Review not found"));

                reviewRepository.delete(review);
        }
}