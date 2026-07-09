package com.wifiads.wifi_ads_platform.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PaymentResponse {

    private Long paymentId;

    private String transactionId;

    private String message;

}