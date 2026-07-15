package com.itcheckout.config;

import com.itcheckout.model.AdminUser;
import com.itcheckout.repository.AdminUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.admin-username}")
    private String seedUsername;

    @Value("${app.seed.admin-password}")
    private String seedPassword;

    public DataSeeder(AdminUserRepository adminUserRepository, PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.findByUsernameIgnoreCase(seedUsername).isEmpty()) {
            AdminUser admin = new AdminUser();
            admin.setUsername(seedUsername);
            admin.setPasswordHash(passwordEncoder.encode(seedPassword));
            adminUserRepository.save(admin);
            System.out.println("Seeded default admin user: " + seedUsername);
        }
    }
}
