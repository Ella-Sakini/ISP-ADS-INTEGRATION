package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.ConnectRequest;
import com.wifiads.wifi_ads_platform.dto.ConnectResponse;
import com.wifiads.wifi_ads_platform.dto.DeviceConnectRequest;
import com.wifiads.wifi_ads_platform.dto.DeviceConnectResponse;
import com.wifiads.wifi_ads_platform.dto.LoginRequest;
import com.wifiads.wifi_ads_platform.dto.LoginResponse;
import com.wifiads.wifi_ads_platform.dto.RegisterRequest;
import com.wifiads.wifi_ads_platform.dto.SessionStatusResponse;
import com.wifiads.wifi_ads_platform.entity.Device;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.DeviceRepository;
import com.wifiads.wifi_ads_platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final DeviceRepository deviceRepository;
    private final PasswordEncoder passwordEncoder;
    private final InternetSessionService sessionService;

    public User register(RegisterRequest request){

        if(userRepository.existsByEmail(request.getEmail())){
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .password(passwordEncoder.encode(request.getPassword()))
                .availableMinutes(0)
                .build();

        return userRepository.save(user);

    }

    public LoginResponse login(LoginRequest request){

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new RuntimeException("Invalid credentials");
        }

        return LoginResponse.builder()
                .token("TEMP-TOKEN")
                .userId(user.getId())
                .fullName(user.getFullName())
                .availableMinutes(user.getAvailableMinutes())
                .build();

    }

    public ConnectResponse connectDevice(ConnectRequest request){

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Device device = Device.builder()
                .macAddress(request.getMacAddress())
                .deviceName(request.getDeviceName())
                .routerId(request.getRouterId())
                .apMac(request.getApMac())
                .ssid(request.getSsid())
                .vlanId(request.getVlanId())
                .owner(user)
                .build();

        deviceRepository.save(device);

        return ConnectResponse.builder()
                .message("Device connected successfully")
                .deviceId(device.getId())
                .build();

    }

    /**
     * Entry point hit from the Omada portal redirect. Registers/updates the
     * device's MAC/AP/VLAN and reports back whether this client already has
     * time remaining, so the captive portal knows whether to show the
     * paywall or just let the client through.
     */
    public DeviceConnectResponse connectByMac(DeviceConnectRequest request){

        String clientMac = request.getClientMac();

        if(clientMac == null || clientMac.isBlank()){
            throw new RuntimeException("clientMac is required");
        }

        String normalizedMac = clientMac.trim().toLowerCase();

        boolean[] isNewUser = { false };

        Device device = deviceRepository.findByMacAddress(normalizedMac)
                .map(existing -> {

                    existing.setApMac(request.getApMac());
                    existing.setSsid(request.getSsid());
                    existing.setVlanId(request.getVlanId());
                    existing.setLastSeenAt(LocalDateTime.now());

                    return deviceRepository.save(existing);

                })
                .orElseGet(() -> {

                    isNewUser[0] = true;

                    String macNoColons = normalizedMac.replace(":", "");

                    User guestUser = User.builder()
                            .fullName("Guest-" + macNoColons)
                            .email("guest_" + macNoColons + "@zureefibre.local")
                            .phoneNumber("GUEST-" + macNoColons)
                            .password(passwordEncoder.encode(normalizedMac + System.nanoTime()))
                            .availableMinutes(0)
                            .build();

                    User savedUser = userRepository.save(guestUser);

                    Device newDevice = Device.builder()
                            .macAddress(normalizedMac)
                            .deviceName("Guest Device")
                            .apMac(request.getApMac())
                            .ssid(request.getSsid())
                            .vlanId(request.getVlanId())
                            .owner(savedUser)
                            .build();

                    return deviceRepository.save(newDevice);

                });

        SessionStatusResponse status = sessionService.getStatus(normalizedMac);

        return DeviceConnectResponse.builder()
                .userId(device.getOwner().getId())
                .deviceId(device.getId())
                .clientMac(normalizedMac)
                .vlanId(device.getVlanId())
                .newUser(isNewUser[0])
                .sessionActive(status.isActive())
                .remainingMinutes(status.getRemainingMinutes())
                .build();
    }

    public String logout(){

        return "User logged out successfully";

    }

}