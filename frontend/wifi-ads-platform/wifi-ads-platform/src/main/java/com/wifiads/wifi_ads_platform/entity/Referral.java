package com.wifiads.wifi_ads_platform.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "referrals")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Referral {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String referralCode;

    /**
     * User who generated the referral
     */
    @ManyToOne
    @JoinColumn(name = "referrer_id")
    private User referrer;

    /**
     * User who used the referral
     */
    @ManyToOne
    @JoinColumn(name = "referred_user_id")
    private User referredUser;

    /**
     * Has referred user completed an ad?
     */
    @Builder.Default
    private Boolean adCompleted = false;

    /**
     * Has reward already been given?
     */
    @Builder.Default
    private Boolean rewardGiven = false;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

}
