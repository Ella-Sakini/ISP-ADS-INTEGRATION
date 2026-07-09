package com.wifiads.wifi_ads_platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class LoginResponse {

    private String token;

    private Long userId;

    private String fullName;

    private Integer availableMinutes;

}