package com.mike.backend.repository;

import com.mike.backend.entity.StoryRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StoryRepository
        extends JpaRepository<StoryRequest, Long> {

}