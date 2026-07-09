package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Advertisement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AdvertisementRepository extends JpaRepository<Advertisement, Long> {

    List<Advertisement> findByActiveTrue();

}