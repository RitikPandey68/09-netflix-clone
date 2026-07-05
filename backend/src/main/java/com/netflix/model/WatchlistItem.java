package com.netflix.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "watchlist_items")
public class WatchlistItem {

    // NOTE ON 5TB OBJECT STORAGE ARCHITECTURAL ROUTING:
    // User transaction history and watchlist links are stored in PostgreSQL.
    // Heavy binary media files (MP4 streams/WebM, cover images) are routed to a MinIO Object Storage Cluster.
    // DDL Config setup:
    // CREATE INDEX idx_user_watchlist ON watchlist_items (user_id, movie_id);

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private String userId;

    @Column(name = "movie_id", nullable = false)
    private Long movieId;

    @Column(name = "added_at", nullable = false)
    private LocalDateTime addedAt;

    // Constructors, Getters & Setters
    public WatchlistItem() {
        this.addedAt = LocalDateTime.now();
    }

    public WatchlistItem(String userId, Long movieId) {
        this.userId = userId;
        this.movieId = movieId;
        this.addedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public Long getMovieId() { return movieId; }
    public void setMovieId(Long movieId) { this.movieId = movieId; }
    public LocalDateTime getAddedAt() { return addedAt; }
    public void setAddedAt(LocalDateTime addedAt) { this.addedAt = addedAt; }
}
