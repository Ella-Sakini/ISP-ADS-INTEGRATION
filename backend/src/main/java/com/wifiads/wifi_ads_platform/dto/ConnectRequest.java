package com.wifiads.wifi_ads_platform.dto;

import lombok.Data;

@Data
public class ConnectRequest {

    private String macAddress;

    private String deviceName;

    private String routerId;

    private String apMac;

    private String ssid;

    private Integer vlanId;

    private Long userId;

}