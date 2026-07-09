package com.wifiads.wifi_ads_platform.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReferralStatusResponse {

    private String referralCode;

    private Boolean adCompleted;

    private Boolean rewardGiven;

}