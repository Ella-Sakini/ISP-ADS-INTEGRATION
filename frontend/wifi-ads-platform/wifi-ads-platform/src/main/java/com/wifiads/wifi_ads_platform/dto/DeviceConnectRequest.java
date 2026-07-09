package com.wifiads.wifi_ads_platform.dto;

public class DeviceConnectRequest {

    private String clientMac;

    private String apMac;

    private String ssid;

    private Integer vlanId;

    public DeviceConnectRequest() {}

    public DeviceConnectRequest(String clientMac) {
        this.clientMac = clientMac;
    }

    public String getClientMac() {
        return clientMac;
    }

    public void setClientMac(String clientMac) {
        this.clientMac = clientMac;
    }
    public String getApMac(){
        return apMac;
    }
    public void setApMac(String apMac){
        this.apMac = apMac;
    }
    public String getSsid(){
        return ssid;
    }

    public void setSsid(String ssid) {
        this.ssid = ssid;
    }

    public Integer getVlanId() {
        return vlanId;
    }

    public void setVlanId(Integer vlanId) {
        this.vlanId = vlanId;
    }
}
