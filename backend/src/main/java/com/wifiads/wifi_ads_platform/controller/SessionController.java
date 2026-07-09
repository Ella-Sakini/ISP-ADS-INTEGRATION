package com.wifiads.wifi_ads_platform.controller;

import com.wifiads.wifi_ads_platform.dto.SessionStatusResponse;
import com.wifiads.wifi_ads_platform.entity.InternetSession;
import com.wifiads.wifi_ads_platform.repository.InternetSessionRepository;
import com.wifiads.wifi_ads_platform.service.InternetSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class SessionController {

    private final InternetSessionRepository repository;

    private final InternetSessionService sessionService;

    @GetMapping("/{id}")
    public InternetSession get(@PathVariable Long id){

        return repository.findById(id).orElseThrow();

    }

    @GetMapping("/status")
    public SessionStatusResponse status(@RequestParam String clientMac){

        return sessionService.getStatus(clientMac);

    }

}