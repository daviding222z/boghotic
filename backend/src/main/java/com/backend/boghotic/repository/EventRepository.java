package com.backend.boghotic.repository;

import com.backend.boghotic.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, Integer> {
}