package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Advertisement;
import com.wifiads.wifi_ads_platform.entity.AdvertisementView;
import com.wifiads.wifi_ads_platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AdvertisementViewRepository extends JpaRepository<AdvertisementView, Long> {

    Optional<AdvertisementView> findByUserAndAdvertisement(User user,
                                                           Advertisement advertisement);

    boolean existsByUserAndAdvertisementAndCompletedTrue(User user,
                                                         Advertisement advertisement);

}