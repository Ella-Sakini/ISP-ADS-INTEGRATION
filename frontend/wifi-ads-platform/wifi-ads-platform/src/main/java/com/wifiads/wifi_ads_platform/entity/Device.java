package com.wifiads.wifi_ads_platform.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name="devices")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Device {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Device MAC Address
     */
    @Column(unique = true)
    private String macAddress;

    private String deviceName;

    /**
     * Router identifier supplied by ISP
     */
    private String routerId;

    /**
     * VLAN ID currently assigned to this client by Omada
     */
    private Integer vlanId;
    /**
     * MAC address of the access point the client is associated with
     */
    private String apMac;

    /**
     * SSID the client connected through
     */
    private String ssid;

    @Builder.Default
    private LocalDateTime lastSeenAt = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name="user_id")
    @JsonIgnoreProperties("devices")
    private User owner;
}
