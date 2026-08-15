package com.smartcity.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AIClassificationResponse {
    private String category;
    private String priority;
    private Double confidence;
    private String suggested_department;
}
