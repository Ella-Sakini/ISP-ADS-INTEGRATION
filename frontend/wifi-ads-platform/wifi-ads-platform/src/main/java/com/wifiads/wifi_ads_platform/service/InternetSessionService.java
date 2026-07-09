package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.SessionStatusResponse;
import com.wifiads.wifi_ads_platform.entity.InternetSession;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.InternetSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InternetSessionService {

    private final InternetSessionRepository repository;

    /**
     * If the client MAC already has an active (unexpired) session, extend it.
     * Otherwise create a fresh one. This avoids stacking overlapping grants
     * for the same device and keeps a single source of truth for "when does
     * this client's access actually run out".
     */
    public InternetSession createOrExtendSession(User user,
                                                 String clientMac,
                                                 Integer vlanId,
                                                 Integer minutes,
                                                 String source) {

        LocalDateTime now = LocalDateTime.now();

        Optional<InternetSession> activeSession =
                repository.findFirstByClientMacAndEndTimeAfterOrderByEndTimeDesc(clientMac, now);

        if (activeSession.isPresent()) {

            InternetSession session = activeSession.get();

            session.setEndTime(session.getEndTime().plusMinutes(minutes));
            session.setAllocatedMinutes(session.getAllocatedMinutes() + minutes);

            if (vlanId != null) {
                session.setVlanId(vlanId);
            }

            return repository.save(session);
        }

        InternetSession session = InternetSession.builder()
                .user(user)
                .clientMac(clientMac)
                .vlanId(vlanId)
                .allocatedMinutes(minutes)
                .source(source)
                .startTime(now)
                .endTime(now.plusMinutes(minutes))
                .build();

        return repository.save(session);
    }

    public SessionStatusResponse getStatus(String clientMac) {

        LocalDateTime now = LocalDateTime.now();

        return repository.findFirstByClientMacAndEndTimeAfterOrderByEndTimeDesc(clientMac, now)
                .map(session -> SessionStatusResponse.builder()
                        .clientMac(clientMac)
                        .vlanId(session.getVlanId())
                        .active(true)
                        .remainingMinutes(
                                (int) Duration.between(now, session.getEndTime()).toMinutes())
                        .endTime(session.getEndTime())
                        .build())
                .orElse(SessionStatusResponse.builder()
                        .clientMac(clientMac)
                        .active(false)
                        .remainingMinutes(0)
                        .build());
    }

}