package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Advertisement;
import com.wifiads.wifi_ads_platform.entity.AdvertisementView;
import com.wifiads.wifi_ads_platform.entity.User;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface AdvertisementViewRepository extends JpaRepository<AdvertisementView, Long> {

    Optional<AdvertisementView> findByUserAndAdvertisement(User user, Advertisement advertisement);

    boolean existsByUserAndAdvertisementAndCompletedTrue(User user, Advertisement advertisement);

    // Locks the row for the life of the caller's transaction. If a second
    // /complete request for the same user+ad (e.g. a page refresh firing a
    // duplicate call) arrives while the first is still in flight, it blocks
    // here instead of reading a stale "not completed yet" snapshot.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select v from AdvertisementView v where v.user = :user and v.advertisement = :advertisement")
    Optional<AdvertisementView> findByUserAndAdvertisementForUpdate(
            @Param("user") User user,
            @Param("advertisement") Advertisement advertisement);
}