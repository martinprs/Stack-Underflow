# Database structure

This document describes the proposed MySQL database structure for the
front-end. The server does not yet connect to a database.

## Relationships

- One user can have many posts and answers.
- Each answer belongs to a post.
- Posts and tags are linked through `post_tags`.
- Users can vote on and save posts.

## Tables

### `users`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `username` | `VARCHAR(255)` | Not null |
| `email` | `VARCHAR(255)` | Not null |
| `password` | `VARCHAR(255)` | Not null; store a password hash, never plaintext |
| `avatar_url` | `TEXT` | Not null |
| `full_name` | `VARCHAR(255)` | Not null |
| `location` | `VARCHAR(255)` | Not null |
| `title` | `VARCHAR(255)` | Not null |
| `about_me` | `TEXT` | Not null |
| `website_link` | `TEXT` | Not null |
| `x_link` | `TEXT` | Not null |
| `github_link` | `TEXT` | Not null |
| `medium_link` | `TEXT` | Not null |
| `created_at` | `TIMESTAMP` | Not null |

### `posts`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `user_id` | `BIGINT UNSIGNED` | Not null; foreign key to `users.id` |
| `post_type` | `TEXT` | Not null |
| `title` | `TEXT` | Not null |
| `body` | `TEXT` | Not null |
| `view_count` | `INT` | Not null |
| `created_at` | `TIMESTAMP` | Not null |
| `updated_at` | `TIMESTAMP` | Not null |

### `answers`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `user_id` | `BIGINT UNSIGNED` | Not null; foreign key to `users.id` |
| `post_id` | `BIGINT UNSIGNED` | Not null; foreign key to `posts.id` |
| `body` | `TEXT` | Not null |

### `tags`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `name` | `VARCHAR(255)` | Not null |
| `description` | `TEXT` | Not null |

### `votes`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `user_id` | `BIGINT UNSIGNED` | Not null; foreign key to `users.id` |
| `post_id` | `BIGINT UNSIGNED` | Not null; foreign key to `posts.id` |
| `value` | `SMALLINT` | Not null |

Unique constraint: (`user_id`, `post_id`) — one vote per user per post.

### `saved_posts`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `user_id` | `BIGINT UNSIGNED` | Not null; foreign key to `users.id` |
| `post_id` | `BIGINT UNSIGNED` | Not null; foreign key to `posts.id` |

Unique constraint: (`user_id`, `post_id`) — a user can save a post once.

### `post_tags`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Primary key, auto-increment, not null |
| `post_id` | `BIGINT UNSIGNED` | Not null; foreign key to `posts.id` |
| `tag_id` | `BIGINT UNSIGNED` | Not null; foreign key to `tags.id` |

Unique constraint: (`post_id`, `tag_id`) — a tag can be linked to a post once.