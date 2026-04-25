package com.campus.hub.auth;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Run database initialization in a separate thread to prevent blocking startup
        new Thread(() -> {
            try {
                System.out.println("\n\u001B[32m################################################################");
                System.out.println("DATABASE CONNECTION INITIALIZING (Background)...");
                System.out.println("################################################################\u001B[0m\n");

                if (!userRepository.existsByEmail("admin@gmail.com")) {
                    User admin = new User();
                    admin.setName("Admin User");
                    admin.setEmail("admin@gmail.com");
                    admin.setPassword(passwordEncoder.encode("admin123"));
                    admin.setRole("ADMIN");
                    userRepository.save(admin);
                    System.out.println("\u001B[32mSUCCESS: Admin user initialized (admin@gmail.com / admin123)\u001B[0m");
                }

                if (!userRepository.existsByEmail("tech@gmail.com")) {
                    User tech = new User();
                    tech.setName("System Technician");
                    tech.setEmail("tech@gmail.com");
                    tech.setPassword(passwordEncoder.encode("tech123"));
                    tech.setRole("TECHNICIAN");
                    userRepository.save(tech);
                    System.out.println("\u001B[32mSUCCESS: Technician user initialized (tech@gmail.com / tech123)\u001B[0m");
                }

                if (!userRepository.existsByEmail("user@gmail.com")) {
                    User user = new User();
                    user.setName("Student User");
                    user.setEmail("user@gmail.com");
                    user.setPassword(passwordEncoder.encode("user123"));
                    user.setRole("USER");
                    userRepository.save(user);
                    System.out.println("\u001B[32mSUCCESS: Student user initialized (user@gmail.com / user123)\u001B[0m");
                }

                System.out.println("\u001B[34mINFO: Data initialization complete.\u001B[0m");
            } catch (Exception e) {
                System.err.println("\n\u001B[31m!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
                System.err.println("CRITICAL ERROR: Could not connect to MongoDB Atlas!");
                System.err.println("Error: " + e.getMessage());
                System.err.println("\nPOSSIBLE SOLUTIONS:");
                System.err.println("1. Check if your current IP is whitelisted in Atlas (Network Access).");
                System.err.println("2. Verify that your Cluster is not paused or terminating.");
                System.err.println("3. Ensure your .env credentials are correct.");
                System.err.println("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!\u001B[0m\n");
            }
        }).start();
    }
}
