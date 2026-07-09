package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.AdCompletionRequest;
import com.wifiads.wifi_ads_platform.dto.AdStartRequest;
import com.wifiads.wifi_ads_platform.dto.AdvertisementResponse;
import com.wifiads.wifi_ads_platform.service.AdvertisementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ads")
@RequiredArgsConstructor
public class AdvertisementController {

    private final AdvertisementService advertisementService;

    @GetMapping("/next")
    public ResponseEntity<AdvertisementResponse> getNextAdvertisement(){

        return ResponseEntity.ok(
                advertisementService.getNextAdvertisement()
        );

    }

    @PostMapping("/start")
    public ResponseEntity<String> startAdvertisement(
            @RequestBody AdStartRequest request){

        return ResponseEntity.ok(
                advertisementService.startAdvertisement(request)
        );

    }

    @PostMapping("/complete")
    public ResponseEntity<String> completeAdvertisement(
            @RequestBody AdCompletionRequest request){

        return ResponseEntity.ok(
                advertisementService.completeAdvertisement(request)
        );

    }

}