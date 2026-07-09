package com.wifiads.wifi_ads_platform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeviceConnectResponse {

    private Long userId;
    private Long deviceId;
    private String clientMac;
    private Integer vlanId;
    private boolean newUser;
    private boolean sessionActive;
    private Integer remainingMinutes;

}
