package com.cropcare.seedlab.config;

import com.cropcare.seedlab.entity.SeedLab;
import com.cropcare.seedlab.repository.SeedLabRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final SeedLabRepository seedLabRepository;

    public DataSeeder(SeedLabRepository seedLabRepository) {
        this.seedLabRepository = seedLabRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // If there are less than 5 labs, it means we either have an empty DB
        // or the old 3 mock labs. Clear them and insert real data.
        if (seedLabRepository.count() < 5) {
            seedLabRepository.deleteAll();

            SeedLab lab1 = new SeedLab(null, "Seed Testing Laboratory, Subramaniampuram", "Coimbatore", "Subramaniampuram", "Subramaniampuram, Coimbatore - 641013", "Government", "Seed Testing, Certification, Moisture Analysis", "0422-2432984", "Active", "https://maps.google.com/?q=Subramaniampuram+Coimbatore");
            SeedLab lab2 = new SeedLab(null, "Seed Testing Laboratory, TNAU", "Coimbatore", "TNAU Campus", "Dept of Seed Science and Technology, TNAU, Coimbatore - 641003", "Government / Institution", "Seed Quality Testing, Germination Testing", "", "Active", "https://maps.google.com/?q=TNAU+Coimbatore");
            SeedLab lab3 = new SeedLab(null, "Seed Testing Laboratory, Madurai", "Madurai", "Nagamalai Pudukottai", "Alwar Nagar, Nagamalai Pudukottai, Madurai - 625019", "Government", "Purity Testing, Germination Testing", "", "Active", "https://maps.google.com/?q=Nagamalai+Pudukottai+Madurai");
            SeedLab lab4 = new SeedLab(null, "Seed Testing Laboratory, Trichy", "Tiruchirappalli", "Manarpuram", "South Street, Manarpuram, Trichy - 620020", "Government", "Seed Testing, Certification", "", "Active", "https://maps.google.com/?q=Manarpuram+Trichy");
            SeedLab lab5 = new SeedLab(null, "Seed Testing Laboratory, Dharmapuri", "Dharmapuri", "Collectorate Compound", "Circuit House Backside, Collectorate Compound, Dharmapuri - 636705", "Government", "Seed Analysis, Certification", "", "Active", "https://maps.google.com/?q=Collectorate+Compound+Dharmapuri");
            SeedLab lab6 = new SeedLab(null, "Seed Testing Laboratory, Thanjavur", "Thanjavur", "Mariamman Koil", "Kattithottam, Mariamman Koil Post, Thanjavur - 613001", "Government", "Seed Testing, Purity Analysis", "", "Active", "https://maps.google.com/?q=Mariamman+Koil+Thanjavur");
            SeedLab lab7 = new SeedLab(null, "Seed Testing Laboratory, Tirunelveli", "Tirunelveli", "Palayamkottai", "Nirubar Colony, Palayamkottai, Tirunelveli - 627002", "Government", "Germination Testing, Moisture Analysis", "", "Active", "https://maps.google.com/?q=Palayamkottai+Tirunelveli");
            SeedLab lab8 = new SeedLab(null, "Integrated Seed Certification Complex", "Erode", "Pichandampalayam", "Lena Avenue, Pichandampalayam (PO), Vaikalmedu, Erode - 638052", "Government", "Seed Testing, Certification", "0424-2268009", "Active", "https://maps.google.com/?q=Vaikalmedu+Erode");
            SeedLab lab9 = new SeedLab(null, "Seed Testing Laboratory, Kancheepuram", "Kanchipuram", "Panjepettai", "Panjepettai, Kancheepuram - 613502", "Government", "Seed Quality Verification, Service Samples", "044-27222977", "Active", "https://maps.google.com/?q=Panjepettai+Kanchipuram");

            seedLabRepository.saveAll(List.of(lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8, lab9));
            System.out.println("Seeded real verified Seed Testing Laboratories.");
        } else {
            System.out.println("Real Seed Testing Laboratories already seeded.");
        }
    }
}
