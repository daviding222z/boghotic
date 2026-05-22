package com.backend.boghotic.controller;

import com.backend.boghotic.dto.AddArtistToEventRequest;
import com.backend.boghotic.model.Artist;
import com.backend.boghotic.model.Event;
import com.backend.boghotic.model.User;
import com.backend.boghotic.repository.ArtistRepository;
import com.backend.boghotic.repository.EventRepository;
import com.backend.boghotic.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ArtistRepository artistRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public AdminController(ArtistRepository artistRepository,
            EventRepository eventRepository,
            UserRepository userRepository) {
        this.artistRepository = artistRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/artists/pending")
    public List<Artist> getPendingArtists() {
        return artistRepository.findAllByApprovedFalse();
    }

    @PutMapping("/artists/approve/{id}")
    public ResponseEntity<String> approveArtist(@PathVariable Integer id) {
        return artistRepository.findById(id)
                .map(artist -> {
                    artist.setApproved(true);
                    artistRepository.save(artist);
                    return ResponseEntity.ok("Artista aprobado");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/events")
    public ResponseEntity<Event> createEvent(@RequestBody Event event, Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        event.setCreatedBy(user.getId());
        Event saved = eventRepository.save(event);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/events/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Integer id) {
        return eventRepository.findById(id)
                .map(event -> {
                    eventRepository.delete(event);
                    return ResponseEntity.ok("Evento eliminado correctamente");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/events/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Integer id, @RequestBody Event updatedEvent) {
        return eventRepository.findById(id)
                .map(event -> {
                    event.setTitle(updatedEvent.getTitle());
                    event.setDescription(updatedEvent.getDescription());
                    event.setLocation(updatedEvent.getLocation());
                    event.setCategory(updatedEvent.getCategory());
                    event.setDate(updatedEvent.getDate());
                    event.setFree(updatedEvent.getFree());
                    event.setFeatured(updatedEvent.getFeatured());
                    event.setLatitude(updatedEvent.getLatitude());
                    event.setLongitude(updatedEvent.getLongitude());

                    Event saved = eventRepository.save(event);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/events/{eventId}/artists")
    public ResponseEntity<String> updateEventArtists(
            @PathVariable Integer eventId,
            @RequestBody List<Integer> artistIds) {

        Event event = eventRepository.findById(eventId).orElse(null);

        if (event == null) {
            return ResponseEntity.notFound().build();
        }

        Set<Artist> artists = new HashSet<>(artistRepository.findAllById(artistIds));

        event.setArtists(artists);
        eventRepository.save(event);

        return ResponseEntity.ok("Artistas del evento actualizados correctamente");
    }

    @Transactional
    @DeleteMapping("/artists/{id}")
    public ResponseEntity<String> deleteArtist(@PathVariable Integer id) {
        return artistRepository.findById(id)
                .map(artist -> {
                    for (Event event : artist.getEvents()) {
                        event.getArtists().remove(artist);
                        eventRepository.save(event);
                    }

                    User user = artist.getUser();

                    artistRepository.delete(artist);

                    if (user != null) {
                        userRepository.delete(user);
                    }

                    return ResponseEntity.ok("Artista eliminado correctamente");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/events/{eventId}/artists")
    public ResponseEntity<String> addArtistToEvent(@PathVariable Integer eventId,
            @RequestBody AddArtistToEventRequest request) {
        Event event = eventRepository.findById(eventId).orElse(null);
        Artist artist = artistRepository.findById(request.getArtistId()).orElse(null);

        if (event == null || artist == null) {
            return ResponseEntity.notFound().build();
        }

        event.getArtists().add(artist);
        eventRepository.save(event);

        return ResponseEntity.ok("Artista asociado al evento correctamente");

    }
}