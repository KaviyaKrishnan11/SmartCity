package com.example.backend.controller;
import org.springframework.web.multipart.MultipartFile;
import com.example.backend.entity.Alert;
import com.example.backend.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin("*")
public class AlertController {

    @Autowired
    private AlertService service;

    

@PostMapping("/create")
public Alert createAlert(
        @RequestParam("title") String title,
        @RequestParam("message") String message,
        @RequestParam("category") String category,
        @RequestParam("priority") String priority,
        @RequestParam("location") String location,
        @RequestParam("createdBy") String createdBy,
        @RequestParam(value = "image", required = false) MultipartFile image
) {

    Alert alert = new Alert();

    alert.setTitle(title);
    alert.setMessage(message);
    alert.setCategory(category);
    alert.setPriority(priority);
    alert.setLocation(location);
    alert.setCreatedBy(createdBy);

    if (image != null && !image.isEmpty()) {
        alert.setImage(image.getOriginalFilename());
    }

    return service.createAlert(alert);
}

    @GetMapping
    public List<Alert> getAllAlerts() {
        return service.getAllAlerts();
    }

    @GetMapping("/location/{location}")
    public List<Alert> getByLocation(@PathVariable String location) {
        return service.getByLocation(location);
    }

    @PutMapping("/archive/{id}")
    public Alert archiveAlert(@PathVariable String id) {
        return service.archiveAlert(id);
    }

    
    @DeleteMapping("/{id}")
    public String deleteAlert(@PathVariable String id) {
        service.deleteAlert(id);
        return "Alert deleted successfully";
    }
}