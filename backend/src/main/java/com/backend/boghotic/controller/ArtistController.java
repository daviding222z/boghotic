package com.backend.boghotic.controller;

import com.backend.boghotic.dto.UpdateArtistProfileRequest;
import com.backend.boghotic.model.Artist;
import com.backend.boghotic.service.ArtistService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/artist")
public class ArtistController {

    private final ArtistService artistService;

    public ArtistController(ArtistService artistService) {
        this.artistService = artistService;
    }

    /**
     * GET /api/artist/profile
     * Obtiene el perfil del artista autenticado
     * 
     * @return ResponseEntity con el Artist del usuario autenticado
     */
    @GetMapping("/profile")
    public ResponseEntity<Artist> getMyProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Artist artist = artistService.getMyProfile(email);
        return ResponseEntity.ok(artist);
    }

    /**
     * PUT /api/artist/profile
     * Actualiza el perfil del artista autenticado
     * 
     * @param updateRequest DTO con los campos a actualizar
     * @return ResponseEntity con el Artist actualizado
     */
    @PutMapping("/profile")
    public ResponseEntity<Artist> updateMyProfile(@Valid @RequestBody UpdateArtistProfileRequest updateRequest) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Artist updatedArtist = artistService.updateMyProfile(email, updateRequest);
        return ResponseEntity.ok(updatedArtist);
    }
}
