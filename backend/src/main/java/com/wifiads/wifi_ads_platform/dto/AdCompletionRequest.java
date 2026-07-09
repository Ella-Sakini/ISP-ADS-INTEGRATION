package com.wifiads.wifi_ads_platform.dto;

import lombok.Data;

@Data
public class AdCompletionRequest {

    private Long userId;

    private Long advertisementId;

    private String clientMac;

}