#!/bin/bash

# Скрипт для обновления SSL сертификатов Let's Encrypt

echo "🔄 Обновление SSL сертификатов..."

# Обновляем сертификаты
docker run --rm \
    -v $(pwd)/certbot/conf:/etc/letsencrypt \
    -v $(pwd)/certbot/www:/var/www/certbot \
    certbot/certbot renew --quiet

# Копируем обновленные сертификаты
DOMAIN=$(ls certbot/conf/live/ | head -n 1)
if [ -n "$DOMAIN" ]; then
    echo "📋 Копируем обновленные сертификаты для $DOMAIN..."
    cp certbot/conf/live/$DOMAIN/fullchain.pem nginx/ssl/cert.pem
    cp certbot/conf/live/$DOMAIN/privkey.pem nginx/ssl/key.pem
    
    # Перезагружаем nginx
    echo "🔄 Перезагружаем nginx..."
    docker compose -f docker-compose.prod.yml exec shiftorg-client nginx -s reload
    
    echo "✅ SSL сертификаты обновлены и nginx перезагружен!"
else
    echo "❌ Не найдены сертификаты для обновления"
fi
