package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Device;
import com.wifiads.wifi_ads_platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DeviceRepository extends JpaRepository<Device, Long> {

    Optional<Device> findByMacAddress(String macAddress);


    Optional<Device> findFirstByOwnerOrderByIdDesc(User owner);

}