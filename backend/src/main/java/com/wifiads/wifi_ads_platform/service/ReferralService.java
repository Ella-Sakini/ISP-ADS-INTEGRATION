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

    @Transactional
    public String completeReferralAd(ReferralRedeemRequest request){
        Referral referral =
                referralRepository.findByReferralCodeForUpdate(
                                request.getReferralCode())
                        .orElseThrow();

        if (referral.getReferredUser() == null) {
            User referredUser =
                    userRepository.findById(request.getReferredUserId())
                            .orElseThrow();
            referral.setReferredUser(referredUser);
        }

        if (Boolean.TRUE.equals(referral.getRewardGiven())) {
            return "Reward already given for this referral.";
        }

        referral.setAdCompleted(true);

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