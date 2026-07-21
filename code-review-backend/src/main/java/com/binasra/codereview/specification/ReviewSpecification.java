package com.binasra.codereview.specification;

import org.springframework.data.jpa.domain.Specification;

import com.binasra.codereview.entity.Review;
import com.binasra.codereview.entity.User;

public class ReviewSpecification {

    private ReviewSpecification() {
    }

    public static Specification<Review> hasUser(User user) {
        return (root, query, cb) -> cb.equal(root.get("user"), user);
    }

    public static Specification<Review> hasLanguage(String language) {
        return (root, query, cb) -> {
            if (language == null || language.isBlank()) {
                return cb.conjunction();
            }
            return cb.equal(cb.lower(root.get("language")),
                    language.toLowerCase());
        };
    }

    public static Specification<Review> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) {
                return cb.conjunction();
            }
            return cb.equal(cb.lower(root.get("status")),
                    status.toLowerCase());
        };
    }

    public static Specification<Review> containsKeyword(String keyword) {
        return (root, query, cb) -> {

            if (keyword == null || keyword.isBlank()) {
                return cb.conjunction();
            }

            String pattern = "%" + keyword.toLowerCase() + "%";

            return cb.or(
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("description")), pattern),
                    cb.like(cb.lower(root.get("codeSnippet")), pattern));
        };
    }
}
