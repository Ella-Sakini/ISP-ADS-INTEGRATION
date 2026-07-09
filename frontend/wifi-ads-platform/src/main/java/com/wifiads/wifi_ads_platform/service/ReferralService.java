package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.CreateReferralResponse;
import com.wifiads.wifi_ads_platform.dto.ReferralRedeemRequest;
import com.wifiads.wifi_ads_platform.dto.ReferralStatusResponse;
import com.wifiads.wifi_ads_platform.entity.Referral;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.ReferralRepository;
import com.wifiads.wifi_ads_platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReferralService {

    private final ReferralRepository referralRepository;
    private final UserRepository userRepository;
    private final RewardService rewardService;

    @Transactional
    public CreateReferralResponse createReferral(Long userId){
        User user = userRepository.findById(userId)
                .orElseThrow();
        String code = UUID.randomUUID()
                .toString()
                .substring(0,8)
                .toUpperCase();
        Referral referral = Referral.builder()
                .referralCode(code)
                .referrer(user)
                .build();
        referralRepository.save(referral);
        return CreateReferralResponse.builder()
                .referralCode(code)
                .referralLink(
                        "https://wifiads.com/ref/" + code
                )
                .build();
    }

    @Transactional
    public String redeemReferral(ReferralRedeemRequest request){
        Referral referral =
                referralRepository.findByReferralCode(
                                request.getReferralCode())
                        .orElseThrow();
        User referredUser =
                userRepository.findById(
                                request.getReferredUserId())
                        .orElseThrow();

        // Guard against a refreshed friend-side page re-submitting redeem
        // against a referral that's already attached to someone.
        if (referral.getReferredUser() != null) {
            if (referral.getReferredUser().getId().equals(referredUser.getId())) {
                return "Referral already redeemed by you.";
            }
            return "This referral has already been used.";
        }

        if(referral.getReferrer().getId()
                .equals(referredUser.getId())){
            return "You cannot refer yourself.";
        }
        referral.setReferredUser(referredUser);
        referralRepository.save(referral);
        return "Referral redeemed successfully. Watch an advertisement to activate reward.";
    }

    /**
     * Called when the friend finishes watching the Zuree-served ad on the
     * referral flow. This is intentionally independent of the internal
     * Advertisement catalog / AdvertisementView machinery — the ad shown
     * here comes from the external Zuree SSP, so there's no local
     * advertisementId to validate against. This is the actual "reward
     * the referrer" trigger for the referral flow.
     *
     * Row-locked by referralCode so a page refresh right after claiming
     * can't fire this twice and double-credit the referrer.
     */
    @Transactional
    public String completeReferralAd(ReferralRedeemRequest request){
        Referral referral =
                referralRepository.findByReferralCodeForUpdate(
                                request.getReferralCode())
                        .orElseThrow();

        if (referral.getReferredUser() == null) {
            // Defensive: redeem should have run first via /redeem, but if
            // it somehow didn't, attach the friend now rather than losing
            // the completion signal.
            User referredUser =
                    userRepository.findById(request.getReferredUserId())
                            .orElseThrow();
            referral.setReferredUser(referredUser);
        }

        if (Boolean.TRUE.equals(referral.getRewardGiven())) {
            return "Reward already given for this referral.";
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

        return "Referral reward credited.";
    }

    public ReferralStatusResponse status(String referralCode){
        Referral referral =
                referralRepository.findByReferralCode(referralCode)
                        .orElseThrow();
        return ReferralStatusResponse.builder()
                .referralCode(referralCode)
                .adCompleted(referral.getAdCompleted())
                .rewardGiven(referral.getRewardGiven())
                .build();
    }
}