package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.RewardResponse;
import com.wifiads.wifi_ads_platform.entity.Device;
import com.wifiads.wifi_ads_platform.entity.RewardTransaction;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.DeviceRepository;
import com.wifiads.wifi_ads_platform.repository.RewardTransactionRepository;
import com.wifiads.wifi_ads_platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class RewardService {

    private final UserRepository userRepository;

    private final RewardTransactionRepository rewardRepository;

    private final DeviceRepository deviceRepository;

    private final InternetSessionService sessionService;

    public RewardResponse getUserRewards(Long userId){

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        var history = rewardRepository.findByUser(user);

        return RewardResponse.builder()
                .availableMinutes(user.getAvailableMinutes())
                .totalRewards(history.size())
                .history(history)
                .build();

    }

    /**
     * @param clientMac may be null (e.g. rewarding a referrer who isn't
     *                  currently on the network) — in that case we fall back
     *                  to their most recently seen device so the time is
     *                  ready for them next time they connect.
     */
    public void rewardUser(User user,
                           String clientMac,
                           Integer minutes,
                           String rewardType) {

        user.setAvailableMinutes(
                user.getAvailableMinutes() + minutes
        );

        userRepository.save(user);

        RewardTransaction transaction = RewardTransaction.builder()
                .user(user)
                .minutesAwarded(minutes)
                .rewardType(rewardType)
                .awardedAt(LocalDateTime.now())
                .build();

        rewardRepository.save(transaction);

        String macToUse = clientMac;

        if (macToUse == null) {
            macToUse = deviceRepository.findFirstByOwnerOrderByIdDesc(user)
                    .map(Device::getMacAddress)
                    .orElse(null);
        }

        if (macToUse == null) {
            // No known device for this user yet — nothing to extend on the network side.
            return;
        }

        Integer vlanId = deviceRepository.findByMacAddress(macToUse)
                .map(Device::getVlanId)
                .orElse(null);

        sessionService.createOrExtendSession(
                user,
                macToUse,
                vlanId,
                minutes,
                rewardType
        );

    }

}