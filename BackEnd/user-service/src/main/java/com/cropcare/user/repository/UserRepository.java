package com.cropcare.user.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cropcare.user.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUserId(Long userId);

    Optional<User> findByEmail(String email);

    boolean existsByUserId(Long userId);

    boolean existsByEmail(String email);

    long countByRole(com.cropcare.user.entity.Role role);

    java.util.List<User> findByRole(com.cropcare.user.entity.Role role);
}