package com.backend.boghotic.service;

import com.backend.boghotic.dto.UpdateArtistProfileRequest;
import com.backend.boghotic.model.Artist;
import com.backend.boghotic.model.User;
import com.backend.boghotic.repository.ArtistRepository;
import com.backend.boghotic.repository.UserRepository;
import com.backend.boghotic.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ArtistService {

    private final ArtistRepository artistRepository;
    private final UserRepository userRepository;

    public ArtistService(ArtistRepository artistRepository,
            UserRepository userRepository) {
        this.artistRepository = artistRepository;
        this.userRepository = userRepository;
    }

    /**
     * Obtiene el perfil del artista autenticado
     * 
     * @param email Email del usuario autenticado (desde JWT)
     * @return Artist asociado al usuario
     * @throws ResourceNotFoundException si no existe el usuario o su artista
     *                                   asociado
     */
    public Artist getMyProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con email: " + email));

        // Obtener el Artist asociado al User
        Artist artist = artistRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Perfil de artista no encontrado para el usuario: " + email));

        return artist;
    }

    /**
     * Actualiza el perfil del artista autenticado
     * 
     * @param email         Email del usuario autenticado (desde JWT)
     * @param updateRequest DTO con los campos a actualizar
     * @return Artist actualizado
     * @throws ResourceNotFoundException si no existe el usuario o su artista
     *                                   asociado
     */
    @Transactional
    public Artist updateMyProfile(String email, UpdateArtistProfileRequest updateRequest) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con email: " + email));

        Artist artist = artistRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Perfil de artista no encontrado para el usuario: " + email));

        // Actualizar solo los campos permitidos
        if (updateRequest.getName() != null && !updateRequest.getName().isBlank()) {
            artist.setName(updateRequest.getName());
        }

        if (updateRequest.getBio() != null) {
            artist.setBio(updateRequest.getBio());
        }

        if (updateRequest.getGenre() != null) {
            artist.setGenre(updateRequest.getGenre());
        }

        if (updateRequest.getCity() != null) {
            artist.setCity(updateRequest.getCity());
        }

        if (updateRequest.getInstagram() != null) {
            artist.setInstagram(updateRequest.getInstagram());
        }

        if (updateRequest.getSpotify() != null) {
            artist.setSpotify(updateRequest.getSpotify());
        }

        if (updateRequest.getImageUrl() != null) {
            artist.setImageUrl(updateRequest.getImageUrl());
        }

        return artistRepository.save(artist);
    }
}
