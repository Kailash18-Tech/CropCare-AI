package com.cropcare.scheme.config;

import com.cropcare.scheme.entity.GovernmentScheme;
import com.cropcare.scheme.repository.GovernmentSchemeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final GovernmentSchemeRepository repository;

    public DataSeeder(GovernmentSchemeRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (repository.count() < 10) {
            repository.deleteAll();

            LocalDateTime now = LocalDateTime.now();

            GovernmentScheme s1 = new GovernmentScheme(null, "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)", "💰", "Income Support", "A central sector scheme providing income support to all landholding farmers' families in the country to supplement their financial needs.", "₹6,000 per year in three equal installments.", "All landholding farmer families.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "Aadhaar Card, Bank Passbook, Land Details", "Online through PM-KISAN portal or via CSCs.", null, "https://pmkisan.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s2 = new GovernmentScheme(null, "PMFBY (Pradhan Mantri Fasal Bima Yojana)", "🛡️", "Crop Insurance", "A comprehensive crop insurance scheme to provide financial support to farmers suffering crop loss/damage arising out of unforeseen events.", "Comprehensive risk cover for crops against non-preventable natural risks.", "All farmers growing notified crops in notified areas.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "Land records, Aadhaar, Bank Details, Sowing Certificate", "Through banks, CSCs, or PMFBY portal.", null, "https://pmfby.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s3 = new GovernmentScheme(null, "PMKSY (Pradhan Mantri Krishi Sinchayee Yojana)", "💧", "Irrigation", "Scheme focused on enhancing water use efficiency ('More crop per drop') and expanding cultivable area under assured irrigation.", "Subsidy for micro-irrigation systems (drip and sprinkler).", "Farmers possessing agricultural land.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "Aadhaar, Land Document, Quotation for equipment", "Apply through respective State Agriculture/Horticulture Department portals.", null, "https://pmksy.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s4 = new GovernmentScheme(null, "Soil Health Card Scheme", "🌱", "Soil Health", "Provides Soil Health Cards to farmers containing crop-wise recommendations of nutrients and fertilizers required for individual farms.", "Free soil testing and customized fertilizer recommendations.", "All farmers.", "Department of Agriculture & Farmers Welfare", "Central", "All India", "None", "State agriculture departments collect samples.", null, "https://soilhealth.dac.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s5 = new GovernmentScheme(null, "Agriculture Infrastructure Fund (AIF)", "🏗️", "Agricultural Infrastructure", "Medium to long term debt financing facility for investment in viable projects for post-harvest management infrastructure.", "3% interest subvention and credit guarantee.", "Farmers, FPOs, PACS, Agri-entrepreneurs.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "DPR, KYC documents, Land ownership proofs", "Online application via AIF portal.", null, "https://agriinfra.dac.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s6 = new GovernmentScheme(null, "Paramparagat Krishi Vikas Yojana (PKVY)", "🌿", "Organic Farming", "Promotes organic farming through cluster approach and Participatory Guarantee System (PGS) certification.", "Financial assistance of ₹50,000 per hectare for 3 years.", "Farmers willing to adopt organic farming in clusters.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "Aadhaar, Land records", "Through State Agriculture Departments.", null, "https://pgsindia-ncof.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s7 = new GovernmentScheme(null, "SMAM (Agricultural Mechanization)", "🚜", "Farm Mechanization", "Promotes inclusive growth of agricultural mechanization to boost productivity.", "Up to 50-80% subsidy for purchasing agricultural machinery.", "Small and marginal farmers, FPOs, Women farmers.", "Ministry of Agriculture & Farmers Welfare", "Central", "All India", "Aadhaar, Bank Passbook, Land records, Machinery Quotation", "Online via Direct Benefit Transfer in Mechanization portal.", null, "https://agrimachinery.nic.in/", "ACTIVE", now, now);
            GovernmentScheme s8 = new GovernmentScheme(null, "Uzhavar Santhai (Farmers' Market)", "🏪", "Market Access", "Tamil Nadu state scheme eliminating middlemen to ensure farmers get better prices and consumers get fresh produce.", "Free stall space, weighing scales, and direct market access.", "Farmers in Tamil Nadu with valid ID cards issued by Dept of Agri.", "Department of Agricultural Marketing and Agri Business, TN", "State", "Tamil Nadu", "Chitta, Adangal, Passport Size Photo", "Apply at local Department of Agriculture offices.", null, "https://www.tnagrisnet.tn.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s9 = new GovernmentScheme(null, "TNIAMP", "🌊", "Irrigation", "A multidisciplinary project in Tamil Nadu to increase agricultural productivity and climate resilience in selected river sub-basins.", "Support for micro-irrigation, climate-resilient seeds, and water management.", "Farmers located in designated sub-basins in Tamil Nadu.", "Government of Tamil Nadu / World Bank", "State", "Tamil Nadu", "Land records proving location in targeted sub-basins.", "Via Water Resources Department and Agriculture Department, TN.", null, "https://tniamp.tn.gov.in/", "ACTIVE", now, now);
            GovernmentScheme s10 = new GovernmentScheme(null, "Kuruvai Special Package", "🌾", "Input Support", "Special assistance provided by the Tamil Nadu Government to farmers in the Delta districts for Kuruvai paddy cultivation.", "Free electricity, seeds at subsidized rates, and fertilizers.", "Paddy farmers in Delta districts of Tamil Nadu.", "Department of Agriculture and Farmers Welfare, TN", "State", "Tamil Nadu", "Land documents, Aadhaar", "Through local Assistant Director of Agriculture.", null, "https://www.tnagrisnet.tn.gov.in/", "ACTIVE", now, now);

            repository.saveAll(List.of(s1, s2, s3, s4, s5, s6, s7, s8, s9, s10));
            System.out.println("Seeded 10 real government agricultural schemes.");
        } else {
            System.out.println("Real schemes already seeded.");
        }
    }
}
