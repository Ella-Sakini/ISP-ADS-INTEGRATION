package com.wifiads.wifi_ads_platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class AdvertisementResponse {

    private Long id;

    private String title;

    private String company;

    private String videoUrl;

    private Integer durationSeconds;

    private Integer rewardMinutes;

}