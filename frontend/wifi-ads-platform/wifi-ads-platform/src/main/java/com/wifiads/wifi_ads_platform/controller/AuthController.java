package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.ConnectRequest;
import com.wifiads.wifi_ads_platform.dto.ConnectResponse;
import com.wifiads.wifi_ads_platform.dto.DeviceConnectRequest;
import com.wifiads.wifi_ads_platform.dto.DeviceConnectResponse;
import com.wifiads.wifi_ads_platform.dto.LoginRequest;
import com.wifiads.wifi_ads_platform.dto.LoginResponse;
import com.wifiads.wifi_ads_platform.dto.RegisterRequest;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<User> register(@Valid @RequestBody RegisterRequest request){

        return ResponseEntity.ok(authService.register(request));

    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request){

        return ResponseEntity.ok(authService.login(request));

    }

    @PostMapping("/connect")
    public ResponseEntity<ConnectResponse> connect(@RequestBody ConnectRequest request){

        return ResponseEntity.ok(authService.connectDevice(request));

    }
    
    @PostMapping("/device-connect")
     public ResponseEntity<DeviceConnectResponse> deviceConnect(@RequestBody DeviceConnectRequest request){

    return ResponseEntity.ok(authService.connectByMac(request));

}

    @PostMapping("/logout")
    public ResponseEntity<String> logout(){

        return ResponseEntity.ok(authService.logout());

    }

}
