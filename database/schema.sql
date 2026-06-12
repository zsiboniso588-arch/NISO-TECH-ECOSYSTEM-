CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    password_hash TEXT
);

CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    owner_id INTEGER
);

CREATE TABLE files (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255),
    owner_id INTEGER
);
