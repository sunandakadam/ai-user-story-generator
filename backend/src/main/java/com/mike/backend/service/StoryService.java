package com.mike.backend.service;

import org.springframework.stereotype.Service;

@Service
public class StoryService {

    public String getMessage() {
        return "Hello from Service Layer";
    }
    public String getAbout() {
    return "AI User Story Generator";
}
}