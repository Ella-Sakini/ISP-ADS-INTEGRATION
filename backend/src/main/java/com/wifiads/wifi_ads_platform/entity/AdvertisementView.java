package com.wifiads.wifi_ads_platform.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name="advertisement_views")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class AdvertisementView {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Advertisement advertisement;

    private LocalDateTime startedAt;

    private LocalDateTime completedAt;

    @Builder.Default
    private Boolean completed = false;

}
