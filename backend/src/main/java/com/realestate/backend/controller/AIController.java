package com.realestate.backend.controller;

import com.realestate.backend.entity.Property;
import com.realestate.backend.service.PropertyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final PropertyService propertyService;

    @Autowired
    public AIController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping("/search")
    public List<Property> aiSearchGet(@RequestParam String query) {
        Map<String, String> payload = new HashMap<>();
        payload.put("prompt", query);
        ResponseEntity<Map<String, Object>> response = aiSearch(payload);
        
        Map<String, Object> body = response.getBody();
        if (body == null) return new ArrayList<>();
        
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> matches = (List<Map<String, Object>>) body.get("matches");
        if (matches == null) return new ArrayList<>();
        
        List<Property> properties = new ArrayList<>();
        for (Map<String, Object> match : matches) {
            properties.add((Property) match.get("property"));
        }
        return properties;
    }

    @PostMapping("/search")
    public ResponseEntity<Map<String, Object>> aiSearch(@RequestBody Map<String, String> payload) {
        String prompt = payload.get("prompt");
        if (prompt == null || prompt.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        List<Property> allProperties = propertyService.getAllProperties();
        String lowerPrompt = prompt.toLowerCase();

        // 🧠 Mock Super-Intelligent AI Processing
        // We simulate an LLM analyzing the abstract vibe
        List<Map<String, Object>> matches = new ArrayList<>();

        for (Property p : allProperties) {
            double vibeScore = 7.0; // Base score
            List<String> whyReasons = new ArrayList<>();
            String lowerDesc = p.getDescription().toLowerCase();

            // 1. Nature & Peace Vibe
            if (lowerPrompt.contains("nature") || lowerPrompt.contains("peace") || lowerPrompt.contains("quiet") || lowerPrompt.contains("birds")) {
                if (lowerDesc.contains("garden") || lowerDesc.contains("green") || lowerDesc.contains("lawn") || lowerDesc.contains("quiet")) {
                    vibeScore += 1.5;
                    whyReasons.add("Lush green surroundings perfect for nature lovers.");
                } else if (p.getType().equalsIgnoreCase("Villa") || p.getType().equalsIgnoreCase("House")) {
                    vibeScore += 0.8;
                    whyReasons.add("Independent properties offer more peace and quiet.");
                } else {
                    vibeScore -= 1.0;
                }
            }

            // 2. Tech / City / Action Vibe
            if (lowerPrompt.contains("tech") || lowerPrompt.contains("office") || lowerPrompt.contains("action") || lowerPrompt.contains("cafe")) {
                if (lowerDesc.contains("metro") || lowerDesc.contains("it park") || lowerDesc.contains("restaurant") || lowerDesc.contains("city")) {
                    vibeScore += 1.5;
                    whyReasons.add("Walking distance to major tech parks and vibrant cafes.");
                } else if (p.getType().equalsIgnoreCase("Apartment")) {
                    vibeScore += 0.5;
                    whyReasons.add("Centralized apartment living keeps you close to the action.");
                }
            }

            // 3. Views / Sunset
            if (lowerPrompt.contains("view") || lowerPrompt.contains("sunset") || lowerPrompt.contains("balcony")) {
                if (lowerDesc.contains("sea") || lowerDesc.contains("skyline") || lowerDesc.contains("terrace") || lowerDesc.contains("360")) {
                    vibeScore += 1.8;
                    whyReasons.add("Features stunning panoramic sunset views from the terrace.");
                } else if (p.getType().equalsIgnoreCase("Penthouse")) {
                    vibeScore += 1.5;
                    whyReasons.add("High floor guarantees unobstructed sunset sightings.");
                }
            }

            // 4. Pet Friendly
            if (lowerPrompt.contains("dog") || lowerPrompt.contains("pet")) {
                 if (lowerDesc.contains("garden") || lowerDesc.contains("lawn")) {
                     vibeScore += 2.0;
                     whyReasons.add("Large private lawn makes it an absolute paradise for dogs!");
                 }
            }

            // Clamp max score to 9.9
            vibeScore = Math.min(9.9, vibeScore);

            // Give random decimal precision for realism
            vibeScore = Math.round(vibeScore * 10.0) / 10.0;

            if (whyReasons.isEmpty()) {
                whyReasons.add("A solid overall match based on your lifestyle profile.");
            }

            // Calculate 'Match Percentage' based on vibe score
            int matchPercentage = (int) ((vibeScore / 10.0) * 100);

            Map<String, Object> resultItem = new HashMap<>();
            resultItem.put("property", p);
            resultItem.put("vibeScore", vibeScore);
            resultItem.put("matchPercentage", matchPercentage);
            resultItem.put("why", whyReasons);

            matches.add(resultItem);
        }

        // Sort by highest vibe score first
        matches.sort((a, b) -> Double.compare((Double) b.get("vibeScore"), (Double) a.get("vibeScore")));

        // Return top 3 matches
        List<Map<String, Object>> topMatches = matches.size() > 3 ? matches.subList(0, 3) : matches;

        Map<String, Object> response = new HashMap<>();
        response.put("matches", topMatches);
        response.put("aiSummary", "I've analyzed your lifestyle preferences and mapped them against our entire database. I found " + topMatches.size() + " properties that perfectly align with your requested vibe.");

        return ResponseEntity.ok(response);
    }
}
