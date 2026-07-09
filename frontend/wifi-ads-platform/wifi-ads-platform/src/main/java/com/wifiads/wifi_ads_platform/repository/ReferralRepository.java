package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.Referral;
import com.wifiads.wifi_ads_platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReferralRepository extends JpaRepository<Referral, Long> {

    Optional<Referral> findByReferralCode(String referralCode);

    List<Referral> findByReferrer(User referrer);

    Optional<Referral> findByReferredUser(User referredUser);

}