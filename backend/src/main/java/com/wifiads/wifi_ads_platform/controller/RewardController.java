package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.RewardResponse;
import com.wifiads.wifi_ads_platform.service.RewardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rewards")
@RequiredArgsConstructor
public class RewardController {

    private final RewardService rewardService;

    @GetMapping("/{userId}")
    public ResponseEntity<RewardResponse> getUserRewards(@PathVariable Long userId){

        return ResponseEntity.ok(rewardService.getUserRewards(userId));

    }

}
