package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.CreateReferralResponse;
import com.wifiads.wifi_ads_platform.dto.ReferralRedeemRequest;
import com.wifiads.wifi_ads_platform.dto.ReferralStatusResponse;
import com.wifiads.wifi_ads_platform.service.ReferralService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/referrals")
@RequiredArgsConstructor
public class ReferralController {

    private final ReferralService referralService;

    @PostMapping("/create")
    public ResponseEntity<CreateReferralResponse> createReferral(
            @RequestParam Long userId){

        return ResponseEntity.ok(
                referralService.createReferral(userId)
        );

    }

    @PostMapping("/redeem")
    public ResponseEntity<String> redeemReferral(
            @RequestBody ReferralRedeemRequest request){

        return ResponseEntity.ok(
                referralService.redeemReferral(request)
        );

    }

    // Fired by the friend-side /ads page once the Zuree ad's countdown
    @PostMapping("/complete-ad")
    public ResponseEntity<String> completeReferralAd(
            @RequestBody ReferralRedeemRequest request){

        return ResponseEntity.ok(
                referralService.completeReferralAd(request)
        );

    }

    @GetMapping("/status")
    public ResponseEntity<ReferralStatusResponse> getStatus(
            @RequestParam String referralCode){

        return ResponseEntity.ok(
                referralService.status(referralCode)
        );

    }

}