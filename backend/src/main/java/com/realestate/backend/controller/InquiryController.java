package com.realestate.backend.controller;

import com.realestate.backend.entity.Inquiry;
import com.realestate.backend.service.InquiryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    @Autowired
    private InquiryService inquiryService;

    @PostMapping
    public ResponseEntity<Inquiry> createInquiry(@RequestBody Inquiry inquiry) {
        return ResponseEntity.ok(inquiryService.createInquiry(inquiry));
    }

    @GetMapping("/all")
    public List<Inquiry> getAllInquiries() {
        return inquiryService.getAllInquiries();
    }

    @GetMapping("/owner/{ownerId}")
    public List<Inquiry> getInquiriesForOwner(@PathVariable Long ownerId) {
        return inquiryService.getInquiriesForOwner(ownerId);
    }

    @GetMapping("/user/{userId}")
    public List<Inquiry> getInquiriesByUser(@PathVariable Long userId) {
        return inquiryService.getInquiriesByUser(userId);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Inquiry> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return inquiryService.updateInquiryStatus(id, status)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Inquiry> markAsRead(@PathVariable Long id) {
        return inquiryService.markAsRead(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
