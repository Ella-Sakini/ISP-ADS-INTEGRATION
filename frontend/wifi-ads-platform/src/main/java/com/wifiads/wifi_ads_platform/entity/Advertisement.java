package com.wifiads.wifi_ads_platform.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name="advertisements")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Advertisement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String company;

    /**
     * Video URL
     */
    private String videoUrl;

    /**
     * Length of advertisement
     */
    private Integer durationSeconds;

    /**
     * Internet reward after successful completion
     */
    private Integer rewardMinutes;

    @Builder.Default
    private Boolean active = true;
}
