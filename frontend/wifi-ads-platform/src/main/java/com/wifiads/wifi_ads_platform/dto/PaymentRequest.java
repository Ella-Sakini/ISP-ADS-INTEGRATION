package com.wifiads.wifi_ads_platform.dto;

import lombok.Data;

@Data
public class PaymentRequest {

    private Long userId;

    private Double amount;

    /**
     * HOURLY
     * DAILY
     * MONTHLY
     */
    private String packageType;

    private String phoneNumber;

    private String clientMac;

}