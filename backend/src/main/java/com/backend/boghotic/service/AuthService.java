package com.backend.boghotic.service;

import com.backend.boghotic.dto.AuthResponse;
import com.backend.boghotic.dto.LoginRequest;
import com.backend.boghotic.dto.RegisterRequest;
import com.backend.boghotic.model.Artist;
import com.backend.boghotic.model.Role;
import com.backend.boghotic.model.User;
import com.backend.boghotic.repository.ArtistRepository;
import com.backend.boghotic.repository.UserRepository;
import com.backend.boghotic.exception.AuthenticationException;
import com.backend.boghotic.exception.ResourceNotFoundException;
import com.backend.boghotic.security.CustomUserDetails;
import com.backend.boghotic.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ArtistRepository artistRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
            ArtistRepository artistRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.artistRepository = artistRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional
    public String registerArtist(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AuthenticationException("El correo ya está registrado");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ARTIST);
        user.setActive(true);

        User savedUser = userRepository.save(user);

        Artist artist = new Artist();
        artist.setName(request.getName());
        artist.setBio(request.getBio());
        artist.setInstagram(request.getInstagram());
        artist.setSpotify(request.getSpotify());
        artist.setImageUrl(request.getImageUrl());
        artist.setImagePublicId(request.getImagePublicId());
        artist.setGenre(request.getGenre());
        artist.setCity(request.getCity());
        artist.setApproved(false);
        artist.setUser(savedUser);

        artistRepository.save(artist);

        return "Artista registrado. Pendiente de aprobación.";
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AuthenticationException("Usuario no encontrado"));

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(token, user.getEmail(), user.getRole().name());
    }
}