#!/bin/bash

# Скрипт для развертывания на macOS с Docker Desktop

docker compose -f docker-compose.yml down
docker compose -f docker-compose.yml build --no-cache
docker compose -f docker-compose.yml up -d
