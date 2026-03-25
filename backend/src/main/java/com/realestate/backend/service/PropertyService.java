package com.realestate.backend.service;

import com.realestate.backend.entity.Property;
import com.realestate.backend.repository.PropertyRepository;
import com.realestate.backend.repository.PropertySearchSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    @Autowired
    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public Page<Property> searchProperties(
            String city, String locality, Double minPrice, Double maxPrice,
            String type, String purpose, Integer bedrooms, String status,
            Pageable pageable
    ) {
        Specification<Property> spec = PropertySearchSpecification.getSearchSpecification(
                city, locality, minPrice, maxPrice, type, purpose, bedrooms, status
        );
        return propertyRepository.findAll(Objects.requireNonNull(spec), Objects.requireNonNull(pageable));
    }

    public List<Property> getPropertiesByUserId(Long userId) {
        return propertyRepository.findByUserId(userId);
    }

    public Optional<Property> getPropertyById(Long id) {
        return propertyRepository.findById(Objects.requireNonNull(id));
    }

    public Property saveProperty(Property property) {
        return propertyRepository.save(Objects.requireNonNull(property));
    }

    public void deleteProperty(Long id) {
        propertyRepository.deleteById(Objects.requireNonNull(id));
    }

}
