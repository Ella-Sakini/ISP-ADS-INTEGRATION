package com.wifiads.wifi_ads_platform.dto;

import lombok.Data;

@Data
public class ReferralRedeemRequest {

    private Long referredUserId;

    private String referralCode;

}