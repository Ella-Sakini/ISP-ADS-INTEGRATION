package com.wifiads.wifi_ads_platform.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private Double amount;

    // HOURLY, DAILY, MONTHLY
    private String packageType;

    // PENDING, SUCCESS, FAILED
    private String status;

    @Column(unique = true)
    private String transactionId;

    private Integer minutesPurchased;

    private String clientMac;

    private Integer vlanId;

    private LocalDateTime paymentTime;

}