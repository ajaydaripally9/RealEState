package com.realestate.backend.config;

import com.realestate.backend.entity.Property;
import com.realestate.backend.repository.PropertyRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;

import com.realestate.backend.entity.User;
import com.realestate.backend.repository.UserRepository;

@Configuration
public class DataInitializer {

        @Bean
        public CommandLineRunner loadData(PropertyRepository repository, UserRepository userRepository) {
                return args -> {
                        if (userRepository.count() == 0) {
                                User demoUser = new User();
                                demoUser.setUsername("demoUser");
                                demoUser.setEmail("demo@example.com");
                                demoUser.setPassword("password123");
                                demoUser.setRole("USER");
                                userRepository.save(demoUser);

                                User adminUser = new User();
                                adminUser.setUsername("admin");
                                adminUser.setEmail("admin@99acres.com");
                                adminUser.setPassword("admin123");
                                adminUser.setRole("ADMIN");
                                userRepository.save(adminUser);
                        }

                        if (repository.count() == 0) {
                                Property p1 = new Property();
                                p1.setTitle("Luxury Villa in Bandra West");
                                p1.setDescription("Stunning 5-bedroom sea-facing villa with infinity pool and premium interiors.");
                                p1.setPrice(85000000.0);
                                p1.setLocation("Bandra West, Mumbai, Maharashtra");
                                p1.setCity("Mumbai");
                                p1.setLocality("Bandra West");
                                p1.setLatitude(19.0595);
                                p1.setLongitude(72.8340);
                                p1.setArea(4500.0);
                                p1.setPricePerSqft(18888.0);
                                p1.setBedrooms(5);
                                p1.setBathrooms(6);
                                p1.setParking(3);
                                p1.setBalconies(2);
                                p1.setImageUrl("https://images.unsplash.com/photo-1613490905146-24876378eeb0?q=80&w=1200");
                                p1.setImages(Arrays.asList("https://images.unsplash.com/photo-1613490905146-24876378eeb0", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"));
                                p1.setAmenities(Arrays.asList("Swimming Pool", "Gym", "Sea View", "Power Backup"));
                                p1.setType("Villa");
                                p1.setPurpose("Buy");
                                p1.setStatus("Available");
                                p1.setPostedBy("Agent");
                                p1.setConstructionStatus("Ready to move");
                                p1.setFacing("East");
                                p1.setTotalFloors(2);
                                p1.setIsVerified(true);

                                Property p2 = new Property();
                                p2.setTitle("Modern Apartment in Koramangala");
                                p2.setDescription("Beautifully designed 2BHK apartment. Close to metro and premium restaurants.");
                                p2.setPrice(45000.0);
                                p2.setLocation("Koramangala 5th Block, Bangalore, Karnataka");
                                p2.setCity("Bangalore");
                                p2.setLocality("Koramangala");
                                p2.setLatitude(12.9340);
                                p2.setLongitude(77.6190);
                                p2.setArea(1200.0);
                                p2.setPricePerSqft(37.5);
                                p2.setBedrooms(2);
                                p2.setBathrooms(2);
                                p2.setParking(1);
                                p2.setBalconies(1);
                                p2.setImageUrl("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200");
                                p2.setAmenities(Arrays.asList("Metro Connectivity", "Security", "Balcony"));
                                p2.setType("Apartment");
                                p2.setPurpose("Rent");
                                p2.setStatus("Available");
                                p2.setPostedBy("Owner");
                                p2.setConstructionStatus("Ready to move");
                                p2.setFacing("North");
                                p2.setIsVerified(true);

                                Property p3 = new Property();
                                p3.setTitle("Premium Penthouse in Gurugram");
                                p3.setDescription("Ultra-luxury penthouse with private terrace and 360-degree city views.");
                                p3.setPrice(120000000.0);
                                p3.setLocation("DLF Phase 5, Gurugram, Haryana");
                                p3.setCity("Gurugram");
                                p3.setLocality("DLF Phase 5");
                                p3.setLatitude(28.4595);
                                p3.setLongitude(77.0723);
                                p3.setArea(5500.0);
                                p3.setPricePerSqft(21818.0);
                                p3.setBedrooms(6);
                                p3.setBathrooms(7);
                                p3.setParking(4);
                                p3.setBalconies(3);
                                p3.setImageUrl("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200");
                                p3.setAmenities(Arrays.asList("Private Terrace", "Home Theatre", "Clubhouse", "Verified Listing"));
                                p3.setType("Penthouse");
                                p3.setPurpose("Buy");
                                p3.setStatus("Available");
                                p3.setPostedBy("Builder");
                                p3.setConstructionStatus("Ready to move");
                                p3.setFacing("East");
                                p3.setTotalFloors(30);
                                p3.setFloorNumber(28);
                                p3.setIsVerified(true);
                                User savedUser = userRepository.findByUsername("demoUser").orElse(null);
                                if (savedUser != null) p3.setUserId(savedUser.getId());

                                Property p4 = new Property();
                                p4.setTitle("Affordable Flat in Noida");
                                p4.setDescription("Compact 1BHK apartment, ideal for students or working professionals. Close to Tech Zone.");
                                p4.setPrice(1500000.0);
                                p4.setLocation("Sector 62, Noida, Uttar Pradesh");
                                p4.setCity("Noida");
                                p4.setLocality("Sector 62");
                                p4.setLatitude(28.6258);
                                p4.setLongitude(77.3769);
                                p4.setArea(600.0);
                                p4.setPricePerSqft(2500.0);
                                p4.setBedrooms(1);
                                p4.setBathrooms(1);
                                p4.setParking(1);
                                p4.setBalconies(1);
                                p4.setImageUrl("https://images.unsplash.com/photo-1593696140826-c58b021acf8b?q=80&w=1200");
                                p4.setAmenities(Arrays.asList("Parking", "Elevator", "Security"));
                                p4.setType("Apartment");
                                p4.setPurpose("Buy");
                                p4.setStatus("Available");
                                p4.setPostedBy("Owner");
                                p4.setConstructionStatus("Ready to move");
                                p4.setFacing("West");
                                p4.setIsVerified(false);

                                @SuppressWarnings("null")
                                List<Property> propertiesToSave = Arrays.asList(p1, p2, p3, p4);
                                repository.saveAll((Iterable<Property>) propertiesToSave);
                        }
                };
        }
}
