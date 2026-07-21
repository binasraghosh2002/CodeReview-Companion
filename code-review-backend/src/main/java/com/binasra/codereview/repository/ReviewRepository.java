package com.binasra.codereview.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.binasra.codereview.entity.Review;
import com.binasra.codereview.entity.User;

public interface ReviewRepository
        extends JpaRepository<Review, Long>,
        JpaSpecificationExecutor<Review> {

    Page<Review> findByUser(User user, Pageable pageable);

    Optional<Review> findByIdAndUser(Long id, User user);
}