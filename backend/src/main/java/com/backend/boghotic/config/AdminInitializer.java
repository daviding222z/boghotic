package com.backend.boghotic.config;

import com.backend.boghotic.model.Role;
import com.backend.boghotic.model.User;
import com.backend.boghotic.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminInitializer {

    @Bean
    CommandLineRunner initializeAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.email:}") String adminEmail,
            @Value("${app.admin.password:}") String adminPassword) {
        return args -> {
            if (adminEmail == null || adminEmail.isBlank()) {
                System.out.println(
                        "ADMIN_EMAIL no está configurado.");
                return;
            }

            String normalizedEmail = adminEmail.trim().toLowerCase();

            User existingUser = userRepository
                    .findByEmail(normalizedEmail)
                    .orElse(null);

            if (existingUser != null) {
                if (existingUser.getRole() != Role.ADMIN) {
                    existingUser.setRole(Role.ADMIN);
                    existingUser.setActive(true);

                    userRepository.save(existingUser);

                    System.out.println(
                            "Usuario existente promovido a ADMIN: "
                                    + normalizedEmail);
                } else {
                    System.out.println(
                            "El administrador ya existe: "
                                    + normalizedEmail);
                }

                return;
            }

            if (adminPassword == null || adminPassword.isBlank()) {
                System.out.println(
                        "No se pudo crear el administrador: "
                                + "ADMIN_PASSWORD no está configurado.");
                return;
            }

            User newAdmin = new User();

            newAdmin.setEmail(normalizedEmail);
            newAdmin.setPassword(
                    passwordEncoder.encode(adminPassword));
            newAdmin.setRole(Role.ADMIN);
            newAdmin.setActive(true);

            userRepository.save(newAdmin);

            System.out.println(
                    "Administrador inicial creado: "
                            + normalizedEmail);
        };
    }
}