package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.PaymentCallbackRequest;
import com.wifiads.wifi_ads_platform.dto.PaymentRequest;
import com.wifiads.wifi_ads_platform.dto.PaymentResponse;
import com.wifiads.wifi_ads_platform.dto.PaymentStatusResponse;
import com.wifiads.wifi_ads_platform.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/stk-push")
    public ResponseEntity<PaymentResponse> stkPush(
            @RequestBody PaymentRequest request){

        return ResponseEntity.ok(
                paymentService.initiatePayment(request)
        );

    }

    @PostMapping("/callback")
    public ResponseEntity<String> callback(
            @RequestBody PaymentCallbackRequest request){

        return ResponseEntity.ok(
                paymentService.callback(request)
        );

    }

    @GetMapping("/status/{id}")
    public ResponseEntity<PaymentStatusResponse> status(
            @PathVariable Long id){

        return ResponseEntity.ok(
                paymentService.getStatus(id)
        );

    }

}