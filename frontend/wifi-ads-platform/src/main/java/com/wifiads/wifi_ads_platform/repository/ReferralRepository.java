package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Referral;
import com.wifiads.wifi_ads_platform.entity.User;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ReferralRepository extends JpaRepository<Referral, Long> {

    Optional<Referral> findByReferralCode(String referralCode);

//    List<Referral> findByReferrer(User referrer);

    Optional<Referral> findByReferredUser(User referredUser);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from Referral r where r.referredUser = :referredUser")
    Optional<Referral> findByReferredUserForUpdate(@Param("referredUser") User referredUser);

    // Locks by referral code directly, since the friend-side page only has
    // the code — not necessarily a resolved referredUser row yet — when
    // it reports "I finished watching." Prevents a page refresh from
    // double-crediting the referrer.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from Referral r where r.referralCode = :referralCode")
    Optional<Referral> findByReferralCodeForUpdate(@Param("referralCode") String referralCode);

}