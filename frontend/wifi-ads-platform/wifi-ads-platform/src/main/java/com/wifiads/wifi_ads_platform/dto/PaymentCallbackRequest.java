package com.wifiads.wifi_ads_platform.dto;

import lombok.Data;

@Data
public class PaymentCallbackRequest {

    private String transactionId;

    /**
     * SUCCESS
     * FAILED
     */
    private String status;


}