package com.smartcity.services;

import com.smartcity.dtos.AIClassificationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AIServiceClient {

    private final RestTemplate restTemplate;

    @Value("${ai.service.url:http://ai-service:8000}")
    private String aiServiceUrl;

    public AIClassificationResponse classifyComplaint(String description) {
        try {
            Map<String, String> request = new HashMap<>();
            request.put("description", description);
            
            return restTemplate.postForObject(
                aiServiceUrl + "/classify",
                request,
                AIClassificationResponse.class
            );
        } catch (Exception e) {
            // Fallback for demo purposes if AI service is down
            return AIClassificationResponse.builder()
                .category("General")
                .priority("Medium")
                .suggested_department("Civic Body")
                .build();
        }
    }
}
