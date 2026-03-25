package com.realestate.backend.service;

import com.realestate.backend.entity.Inquiry;
import com.realestate.backend.repository.InquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Objects;

import java.util.List;
import java.util.Optional;

@Service
public class InquiryService {

    @Autowired
    private InquiryRepository inquiryRepository;

    public Inquiry createInquiry(Inquiry inquiry) {
        return Objects.requireNonNull(inquiryRepository.save(Objects.requireNonNull(inquiry)));
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll();
    }

    public List<Inquiry> getInquiriesForOwner(Long ownerId) {
        return inquiryRepository.findByOwnerId(ownerId);
    }

    public List<Inquiry> getInquiriesByUser(Long userId) {
        return inquiryRepository.findByUserId(userId);
    }

    @SuppressWarnings("null")
    public Optional<Inquiry> updateInquiryStatus(Long id, String status) {
        return inquiryRepository.findById(id).map(inquiry -> {
            inquiry.setStatus(status);
            return Objects.requireNonNull(inquiryRepository.save(inquiry));
        });
    }

    @SuppressWarnings("null")
    public Optional<Inquiry> markAsRead(Long id) {
        return inquiryRepository.findById(id).map(inquiry -> {
            inquiry.setIsRead(true);
            return Objects.requireNonNull(inquiryRepository.save(inquiry));
        });
    }
}
