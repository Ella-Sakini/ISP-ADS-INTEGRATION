package com.wifiads.wifi_ads_platform.service;

import com.wifiads.wifi_ads_platform.dto.PaymentCallbackRequest;
import com.wifiads.wifi_ads_platform.dto.PaymentRequest;
import com.wifiads.wifi_ads_platform.dto.PaymentResponse;
import com.wifiads.wifi_ads_platform.dto.PaymentStatusResponse;
import com.wifiads.wifi_ads_platform.entity.Device;
import com.wifiads.wifi_ads_platform.entity.Payment;
import com.wifiads.wifi_ads_platform.entity.User;
import com.wifiads.wifi_ads_platform.repository.DeviceRepository;
import com.wifiads.wifi_ads_platform.repository.PaymentRepository;
import com.wifiads.wifi_ads_platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    private final UserRepository userRepository;

    private final DeviceRepository deviceRepository;

    private final RewardService rewardService;

    public PaymentResponse initiatePayment(PaymentRequest request){

        User user = userRepository.findById(request.getUserId())
                .orElseThrow();

        String transactionId = UUID.randomUUID().toString();

        int minutes = switch (request.getPackageType().toLowerCase()){

            case "1hr" -> 60;
            case "2hr" -> 120;
            case "3hr" -> 180;
            case "6hr" -> 360;
            case "1day" -> 1440;
            case "3day" -> 4320;
            case "7day" -> 10080;

            default -> throw new RuntimeException("Invalid package: " + request.getPackageType());

        };

        Integer vlanId = null;

        if (request.getClientMac() != null) {
            vlanId = deviceRepository.findByMacAddress(request.getClientMac())
                    .map(Device::getVlanId)
                    .orElse(null);
        }

        Payment payment = Payment.builder()
                .user(user)
                .amount(request.getAmount())
                .packageType(request.getPackageType())
                .transactionId(transactionId)
                .status("PENDING")
                .minutesPurchased(minutes)
                .clientMac(request.getClientMac())
                .vlanId(vlanId)
                .build();

        paymentRepository.save(payment);

        return PaymentResponse.builder()
                .paymentId(payment.getId())
                .transactionId(transactionId)
                .message("STK Push initiated successfully.")
                .build();

    }

    public String callback(PaymentCallbackRequest request){

        Payment payment = paymentRepository
                .findByTransactionId(request.getTransactionId())
                .orElseThrow();

        payment.setStatus(request.getStatus());

        payment.setPaymentTime(LocalDateTime.now());

        paymentRepository.save(payment);

        if(request.getStatus().equalsIgnoreCase("SUCCESS")){

            rewardService.rewardUser(
                    payment.getUser(),
                    payment.getClientMac(),
                    payment.getMinutesPurchased(),
                    "PAYMENT"
            );

        }

        return "Callback received.";

    }

    public PaymentStatusResponse getStatus(Long paymentId){

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow();

        return PaymentStatusResponse.builder()
                .paymentId(payment.getId())
                .transactionId(payment.getTransactionId())
                .status(payment.getStatus())
                .amount(payment.getAmount())
                .build();

    }

}