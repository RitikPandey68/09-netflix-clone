# Project 9 — Netflix Clone

A premium movie streaming dashboard clone inspired by Netflix's UI, built with Spring Boot, JPA/Hibernate, PostgreSQL, and MinIO Object Storage.

## 🚀 Core Features
- **Sleek Billboard Banner:** Cinematic display banner with action links.
- **Categorised Rows:** Horizontal scroll carousels (Trending, Sci-Fi, Horror).
- **Interactive Details Overlay:** Movie modal drawer containing description meta and user reviews.
- **My Watchlist:** Add/remove items with bookmark updates.
- **Simulated HUD Video Player:** Ultra HD 4K player interface with seek timeline.

## 💾 5TB Scale Database Design
- **Object Storage Offloading:** Raw video media streams are sharded directly inside MinIO object storage.
- **Hybrid Schema:** Relational watchlists in PostgreSQL, unstructured catalog logs and comments indexes in MongoDB.

## 🛠️ Tech Stack
- **Backend:** Java, Spring Boot, JPA/Hibernate
- **Database:** PostgreSQL, MinIO Object Storage
- **Frontend:** Vanilla HTML5, CSS3, JavaScript

## 🐳 Docker Deployment
```bash
docker-compose up -d --build
```
