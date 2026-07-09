package com.wifiads.wifi_ads_platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SessionStatusResponse {

    private String clientMac;
    private Integer vlanId;
    private boolean active;
    private Integer remainingMinutes;
    private LocalDateTime endTime;
}