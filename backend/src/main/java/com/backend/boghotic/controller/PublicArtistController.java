package com.backend.boghotic.controller;

import com.backend.boghotic.model.Artist;
import com.backend.boghotic.repository.ArtistRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public/artists")
public class PublicArtistController {

    private final ArtistRepository artistRepository;

    public PublicArtistController(ArtistRepository artistRepository) {
        this.artistRepository = artistRepository;
    }

    @GetMapping
    public List<Artist> getAllApprovedArtists() {
        return artistRepository.findAllByApprovedTrue();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Artist> getArtistById(@PathVariable Integer id) {
        return artistRepository.findByIdAndApprovedTrue(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}