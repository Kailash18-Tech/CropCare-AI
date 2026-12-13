package com.cropcare.report.dto;

public class ReportStatisticsResponse {

    private long totalScanReports;

    private long cropsScanned;

    private long thisMonthReports;

    public ReportStatisticsResponse() {
    }

    public ReportStatisticsResponse(
            long totalScanReports,
            long cropsScanned,
            long thisMonthReports) {

        this.totalScanReports = totalScanReports;
        this.cropsScanned = cropsScanned;
        this.thisMonthReports = thisMonthReports;
    }

    public long getTotalScanReports() {
        return totalScanReports;
    }

    public void setTotalScanReports(long totalScanReports) {
        this.totalScanReports = totalScanReports;
    }

    public long getCropsScanned() {
        return cropsScanned;
    }

    public void setCropsScanned(long cropsScanned) {
        this.cropsScanned = cropsScanned;
    }

    public long getThisMonthReports() {
        return thisMonthReports;
    }

    public void setThisMonthReports(long thisMonthReports) {
        this.thisMonthReports = thisMonthReports;
    }
}