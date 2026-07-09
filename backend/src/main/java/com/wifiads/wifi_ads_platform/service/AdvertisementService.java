package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.AdCompletionRequest;
import com.wifiads.wifi_ads_platform.dto.AdStartRequest;
import com.wifiads.wifi_ads_platform.dto.AdvertisementResponse;
import com.wifiads.wifi_ads_platform.entity.Advertisement;
import com.wifiads.wifi_ads_platform.entity.AdvertisementView;
import com.wifiads.wifi_ads_platform.entity.Referral;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.AdvertisementRepository;
import com.wifiads.wifi_ads_platform.repository.AdvertisementViewRepository;
import com.wifiads.wifi_ads_platform.repository.ReferralRepository;
import com.wifiads.wifi_ads_platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdvertisementService {

    private final AdvertisementRepository advertisementRepository;

    private final AdvertisementViewRepository advertisementViewRepository;

    private final UserRepository userRepository;

    private final RewardService rewardService;

    private final ReferralRepository referralRepository;

    public AdvertisementResponse getNextAdvertisement(){

        List<Advertisement> ads = advertisementRepository.findByActiveTrue();

        if(ads.isEmpty()){
            throw new RuntimeException("No advertisements available.");
        }

        Advertisement ad = ads.getFirst();

        return AdvertisementResponse.builder()
                .id(ad.getId())
                .title(ad.getTitle())
                .company(ad.getCompany())
                .videoUrl(ad.getVideoUrl())
                .durationSeconds(ad.getDurationSeconds())
                .rewardMinutes(ad.getRewardMinutes())
                .build();

    }

    public String startAdvertisement(AdStartRequest request){

        User user = userRepository.findById(request.getUserId())
                .orElseThrow();

        Advertisement advertisement = advertisementRepository.findById(
                        request.getAdvertisementId())
                .orElseThrow();

        AdvertisementView view = AdvertisementView.builder()
                .user(user)
                .advertisement(advertisement)
                .startedAt(LocalDateTime.now())
                .completed(false)
                .build();

        advertisementViewRepository.save(view);

        return "Advertisement started.";

    }

    @Transactional
    public String completeAdvertisement(AdCompletionRequest request){

        User user = userRepository.findById(request.getUserId())
                .orElseThrow();

        Advertisement advertisement =
                advertisementRepository.findById(request.getAdvertisementId())
                        .orElseThrow();

        // Row-level lock: a duplicate call for the same user+ad (page
        // refresh, retry, double-click) blocks here until the first
        // request's transaction commits, then falls into the branch below
        // instead of double-rewarding.
        AdvertisementView view =
                advertisementViewRepository
                        .findByUserAndAdvertisementForUpdate(user, advertisement)
                        .orElseThrow();

        if (view.isCompleted()) {
            return "Reward already claimed.";
        }

        view.setCompleted(true);
        view.setCompletedAt(LocalDateTime.now());
        advertisementViewRepository.save(view);

        rewardService.rewardUser(
                user,
                request.getClientMac(),
                advertisement.getRewardMinutes(),
                "ADVERTISEMENT"
        );

        referralRepository.findByReferredUserForUpdate(user)
                .ifPresent(referral -> awardReferralIfNeeded(referral));

        return "Advertisement completed successfully.";

    }

    private void awardReferralIfNeeded(Referral referral) {

        if (referral.getRewardGiven()) {
            return;
        }

        referral.setAdCompleted(true);

        // Referrer isn't necessarily connected right now —
        // rewardUser falls back to their last known device.
        rewardService.rewardUser(
                referral.getReferrer(),
                null,
                30,
                "REFERRAL"
        );

        referral.setRewardGiven(true);

        referralRepository.save(referral);

    }

}