package com.backend.boghotic.repository;

import com.backend.boghotic.model.Artist;
import com.backend.boghotic.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ArtistRepository extends JpaRepository<Artist, Integer> {
    Optional<Artist> findByIdAndApprovedTrue(Integer id);

    List<Artist> findAllByApprovedTrue();

    List<Artist> findAllByApprovedFalse();

    Optional<Artist> findByUser(User user);
}