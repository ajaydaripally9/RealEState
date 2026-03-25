package com.realestate.backend.controller;

import com.realestate.backend.entity.Property;
import com.realestate.backend.service.PropertyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private PropertyService propertyService;

    @GetMapping("/properties")
    public List<Property> getAllProperties() {
        return propertyService.getAllProperties();
    }

    @PatchMapping("/properties/{id}/verify")
    public ResponseEntity<Property> verifyProperty(@PathVariable Long id, @RequestBody Map<String, Boolean> payload) {
        Boolean isVerified = payload.get("isVerified");
        return propertyService.getPropertyById(id).map(p -> {
            p.setIsVerified(isVerified != null ? isVerified : true);
            return ResponseEntity.ok(propertyService.saveProperty(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/properties/{id}")
    public ResponseEntity<Void> deleteProperty(@PathVariable Long id) {
        propertyService.deleteProperty(id);
        return ResponseEntity.noContent().build();
    }
}
