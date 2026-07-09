package com.wifiads.wifi_ads_platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class ConnectResponse {

    private String message;

    private Long deviceId;

}