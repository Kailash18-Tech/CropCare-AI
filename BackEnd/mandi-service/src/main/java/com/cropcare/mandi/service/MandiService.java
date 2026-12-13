package com.cropcare.mandi.service;

import com.cropcare.mandi.dto.CurrentPriceDTO;
import com.cropcare.mandi.dto.HistoryPriceDTO;
import com.cropcare.mandi.entity.MandiMarket;
import com.cropcare.mandi.entity.MandiPrice;
import com.cropcare.mandi.repository.MandiMarketRepository;
import com.cropcare.mandi.repository.MandiPriceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.text.DecimalFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MandiService {

    @Autowired
    private MandiMarketRepository marketRepository;

    @Autowired
    private MandiPriceRepository priceRepository;

    public Map<String, List<String>> getMarketsByLocation() {
        List<MandiMarket> allMarkets = marketRepository.findAll();
        Map<String, List<String>> result = new LinkedHashMap<>();

        for (MandiMarket market : allMarkets) {
            result.computeIfAbsent(market.getLocation(), k -> new ArrayList<>()).add(market.getName());
        }
        return result;
    }

    public List<CurrentPriceDTO> getCurrentPrices(String marketName) {
        MandiMarket market = marketRepository.findByName(marketName)
                .orElseThrow(() -> new RuntimeException("Market not found"));

        // In a real app we'd fetch the latest date, here we just use max date from DB
        List<MandiPrice> allPrices = priceRepository.findAll(); // Simplified for mock
        LocalDate maxDate = allPrices.stream()
                .map(MandiPrice::getPriceDate)
                .max(LocalDate::compareTo)
                .orElse(LocalDate.now());

        List<MandiPrice> currentPrices = priceRepository.findByMarketAndPriceDate(market, maxDate);
        List<MandiPrice> previousPrices = priceRepository.findByMarketAndPriceDate(market, maxDate.minusDays(1));

        Map<String, Double> prevPriceMap = previousPrices.stream()
                .collect(Collectors.toMap(MandiPrice::getCropName, MandiPrice::getPrice));

        List<CurrentPriceDTO> dtos = new ArrayList<>();
        DecimalFormat df = new DecimalFormat("#,##0");
        DecimalFormat pctDf = new DecimalFormat("0.0");

        for (MandiPrice cp : currentPrices) {
            Double prev = prevPriceMap.get(cp.getCropName());
            String change = "";
            String changeType = "";

            if (prev != null && prev > 0) {
                double diff = cp.getPrice() - prev;
                double pct = Math.abs((diff / prev) * 100);
                if (diff > 0) {
                    change = "▲ " + pctDf.format(pct) + "%";
                    changeType = "up";
                } else if (diff < 0) {
                    change = "▼ " + pctDf.format(pct) + "%";
                    changeType = "down";
                } else {
                    change = "- 0.0%";
                    changeType = "none";
                }
            }

            dtos.add(new CurrentPriceDTO(
                    cp.getId(),
                    cp.getCropName(),
                    "₹" + df.format(cp.getPrice()),
                    change,
                    changeType
            ));
        }

        return dtos;
    }

    public List<HistoryPriceDTO> getPriceHistory(String marketName, String cropName) {
        MandiMarket market = marketRepository.findByName(marketName)
                .orElseThrow(() -> new RuntimeException("Market not found"));

        List<MandiPrice> history = priceRepository.findByMarketAndCropNameOrderByPriceDateDesc(market, cropName);

        List<HistoryPriceDTO> dtos = new ArrayList<>();
        DecimalFormat df = new DecimalFormat("#,##0");
        DecimalFormat pctDf = new DecimalFormat("0.0");
        DateTimeFormatter dtf = DateTimeFormatter.ofPattern("dd MMM yyyy", Locale.ENGLISH);

        for (int i = 0; i < history.size(); i++) {
            MandiPrice current = history.get(i);
            MandiPrice prev = (i + 1 < history.size()) ? history.get(i + 1) : null;

            String change = "";
            String changeType = "";

            if (prev != null && prev.getPrice() > 0) {
                double diff = current.getPrice() - prev.getPrice();
                double pct = Math.abs((diff / prev.getPrice()) * 100);
                if (diff > 0) {
                    change = "▲ " + pctDf.format(pct) + "%";
                    changeType = "up";
                } else if (diff < 0) {
                    change = "▼ " + pctDf.format(pct) + "%";
                    changeType = "down";
                } else {
                    change = "- 0.0%";
                    changeType = "none";
                }
            }

            dtos.add(new HistoryPriceDTO(
                    current.getId(),
                    current.getPriceDate().format(dtf),
                    "₹" + df.format(current.getPrice()),
                    change,
                    changeType
            ));
        }

        return dtos;
    }
}
