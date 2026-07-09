package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.InternetSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.Optional;

public interface InternetSessionRepository extends JpaRepository<InternetSession, Long> {
    /**
     * current active session for a given client MAC
     */
    Optional<InternetSession> findFirstByClientMacAndEndTimeAfterOrderByEndTimeDesc(
            String clientMac, LocalDateTime now
    );
}