package com.wifiads.wifi_ads_platform.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "internet_sessions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternetSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    /**
     * The physical client this session grants access to
     */
    @Column(nullable = false)
    private String clientMac;
    /**
     * VLAN the client was on when the session was granted
     */
    private Integer vlanId;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private Integer allocatedMinutes;

    // ADVERTISEMENT, PAYMENT, REFERRAL
    private String source;

}