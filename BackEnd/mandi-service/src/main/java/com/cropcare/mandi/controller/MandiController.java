package com.cropcare.mandi.controller;

import com.cropcare.mandi.dto.CurrentPriceDTO;
import com.cropcare.mandi.dto.HistoryPriceDTO;
import com.cropcare.mandi.service.MandiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mandi")
public class MandiController {

    @Autowired
    private MandiService mandiService;

    @GetMapping("/markets")
    public ResponseEntity<Map<String, List<String>>> getMarkets() {
        return ResponseEntity.ok(mandiService.getMarketsByLocation());
    }

    @GetMapping("/prices/current")
    public ResponseEntity<List<CurrentPriceDTO>> getCurrentPrices(@RequestParam String market) {
        return ResponseEntity.ok(mandiService.getCurrentPrices(market));
    }

    @GetMapping("/prices/history")
    public ResponseEntity<List<HistoryPriceDTO>> getPriceHistory(
            @RequestParam String market,
            @RequestParam String crop) {
        return ResponseEntity.ok(mandiService.getPriceHistory(market, crop));
    }
}
