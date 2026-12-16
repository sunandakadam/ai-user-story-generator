package com.mike.backend.controller;

import com.mike.backend.service.StoryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    private final StoryService storyService;

    public TestController(StoryService storyService) {
        this.storyService = storyService;
    }

    @GetMapping("/hello")
    public String hello() {

        return storyService.getMessage();

    }

    @GetMapping("/about")
    public String about() {
        return storyService.getAbout();
    }
}