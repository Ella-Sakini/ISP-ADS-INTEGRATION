package com.wifiads.wifi_ads_platform.repository;

import com.wifiads.wifi_ads_platform.entity.RewardTransaction;
import com.wifiads.wifi_ads_platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RewardTransactionRepository extends JpaRepository<RewardTransaction,Long> {

    List<RewardTransaction> findByUser(User user);

}