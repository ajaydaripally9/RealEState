package com.realestate.backend.controller;

import com.realestate.backend.entity.Favorite;
import com.realestate.backend.entity.Property;
import com.realestate.backend.entity.User;
import com.realestate.backend.repository.FavoriteRepository;
import com.realestate.backend.repository.PropertyRepository;
import com.realestate.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    @Autowired
    private FavoriteRepository favoriteRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PropertyRepository propertyRepository;

    @PostMapping("/toggle")
    public ResponseEntity<?> toggleFavorite(@RequestBody Map<String, Object> payload) {
        if (!payload.containsKey("userId") || !payload.containsKey("propertyId")) {
            return ResponseEntity.badRequest().body("userId and propertyId are required");
        }

        Long userId = Long.valueOf(payload.get("userId").toString());
        Long propertyId = Long.valueOf(payload.get("propertyId").toString());

        Optional<User> userOpt = userRepository.findById(Objects.requireNonNull(userId));
        Optional<Property> propertyOpt = propertyRepository.findById(Objects.requireNonNull(propertyId));

        if (userOpt.isEmpty() || propertyOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("User or Property not found");
        }

        User user = userOpt.get();
        Property property = propertyOpt.get();

        Optional<Favorite> existingFavorite = favoriteRepository.findByUserAndProperty(user, property);

        if (existingFavorite.isPresent()) {
            favoriteRepository.delete(Objects.requireNonNull(existingFavorite.get()));
            return ResponseEntity.ok("Property removed from favorites");
        } else {
            Favorite favorite = new Favorite();
            favorite.setUser(user);
            favorite.setProperty(property);
            favoriteRepository.save(favorite);
            return ResponseEntity.ok("Property added to favorites");
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Property>> getUserFavorites(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(Objects.requireNonNull(userId));
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        List<Favorite> favorites = favoriteRepository.findByUser(userOpt.get());
        List<Property> favoritedProperties = favorites.stream()
                .map(Favorite::getProperty)
                .collect(Collectors.toList());

        return ResponseEntity.ok(favoritedProperties);
    }
}
