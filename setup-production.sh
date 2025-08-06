#!/bin/bash

# Скрипт для развертывания ShiftOrg Clone на продакшен сервере

echo "� Начинаем развертывание ShiftOrg Clone на продакшен..."

git pull

# Создаем необходимые директории
echo "� Создаем директории..."
mkdir -p logs/nginx
mkdir -p data
mkdir -p nginx/ssl

cp /etc/letsencrypt/live/shifts.matveev.me/fullchain.pem nginx/ssl/cert.pem
cp /etc/letsencrypt/live/shifts.matveev.me/privkey.pem nginx/ssl/key.pem

# Останавливаем существующие контейнеры
echo "🛑 Останавливаем существующие контейнеры..."
docker compose -f docker-compose.prod.yml down

# Сборка и запуск контейнеров
echo "🔨 Собираем и запускаем контейнеры..."
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d

# Ждем, пока контейнеры запустятся
echo "⏳ Ждем запуска контейнеров..."
sleep 30

# Проверяем статус контейнеров
echo "📊 Проверяем статус контейнеров..."
docker compose -f docker-compose.prod.yml ps

# Проверяем health check
echo "🏥 Проверяем доступность приложения..."
curl -f https://shifts.matveev.me/health || echo "⚠️  Health check не прошел, проверьте логи"
