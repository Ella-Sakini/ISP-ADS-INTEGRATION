package com.wifiads.wifi_ads_platform.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CreateReferralResponse {

    private String referralCode;

    private String referralLink;

}