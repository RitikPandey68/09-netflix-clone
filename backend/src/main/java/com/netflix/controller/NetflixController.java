package com.netflix.controller;

import com.netflix.model.MovieReview;
import com.netflix.model.WatchlistItem;
import com.netflix.repository.MovieReviewRepository;
import com.netflix.repository.WatchlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/netflix")
@CrossOrigin(origins = "*")
public class NetflixController {

    @Autowired
    private WatchlistRepository watchlistRepository;

    @Autowired
    private MovieReviewRepository reviewRepository;

    @GetMapping("/watchlist/{userId}")
    public List<WatchlistItem> getWatchlist(@PathVariable String userId) {
        return watchlistRepository.findByUserId(userId);
    }

    @PostMapping("/watchlist")
    public ResponseEntity<?> addToWatchlist(@RequestBody WatchlistItem item) {
        Optional<WatchlistItem> existing = watchlistRepository.findByUserIdAndMovieId(item.getUserId(), item.getMovieId());
        if (existing.isPresent()) {
            return ResponseEntity.ok(existing.get());
        }
        return ResponseEntity.ok(watchlistRepository.save(item));
    }

    @DeleteMapping("/watchlist/{userId}/{movieId}")
    public ResponseEntity<?> removeFromWatchlist(@PathVariable String userId, @PathVariable Long movieId) {
        Optional<WatchlistItem> item = watchlistRepository.findByUserIdAndMovieId(userId, movieId);
        if (item.isPresent()) {
            watchlistRepository.delete(item.get());
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/reviews/{movieId}")
    public List<MovieReview> getReviews(@PathVariable Long movieId) {
        return reviewRepository.findByMovieIdOrderByCreatedAtDesc(movieId);
    }

    @PostMapping("/reviews")
    public MovieReview addReview(@RequestBody MovieReview review) {
        return reviewRepository.save(review);
    }
}
