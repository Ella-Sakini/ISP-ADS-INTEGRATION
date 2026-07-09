package com.wifiads.wifi_ads_platform.dto;

import com.wifiads.wifi_ads_platform.entity.RewardTransaction;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RewardResponse {

    private Integer availableMinutes;

    private Integer totalRewards;

    private List<RewardTransaction> history;

}