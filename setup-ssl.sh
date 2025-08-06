#!/bin/bash

# Скрипт для настройки SSL сертификатов
# Использует Let's Encrypt для получения бесплатных SSL сертификатов

echo "🔒 Настройка SSL сертификатов для ShiftOrg Clone..."

# Проверяем, что домен передан как аргумент
if [ -z "$1" ]; then
    echo "❌ Пожалуйста, укажите ваш домен как аргумент:"
    echo "   ./setup-ssl.sh your-domain.com"
    exit 1
fi

DOMAIN=$1
EMAIL=${2:-"admin@$DOMAIN"}

echo "🌐 Домен: $DOMAIN"
echo "📧 Email: $EMAIL"

# Создаем директории для SSL
echo "📁 Создаем директории для SSL..."
mkdir -p nginx/ssl
mkdir -p certbot/conf
mkdir -p certbot/www

# Создаем временную конфигурацию nginx для получения сертификата
echo "⚙️  Создаем временную конфигурацию nginx..."
cat > nginx/sites-available/temp-ssl <<EOF
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://\$server_name\$request_uri;
    }
}
EOF

# Копируем временную конфигурацию
cp nginx/sites-available/temp-ssl nginx/sites-enabled/default.conf

# Запускаем nginx для получения сертификата
echo "🚀 Запускаем временный nginx..."
docker run -d --name temp-nginx \
    -p 80:80 \
    -v $(pwd)/nginx/sites-enabled:/etc/nginx/conf.d \
    -v $(pwd)/certbot/www:/var/www/certbot \
    nginx:alpine

# Ждем запуска nginx
sleep 5

# Получаем SSL сертификат
echo "🔐 Получаем SSL сертификат от Let's Encrypt..."
docker run --rm \
    -v $(pwd)/certbot/conf:/etc/letsencrypt \
    -v $(pwd)/certbot/www:/var/www/certbot \
    certbot/certbot certonly \
    --webroot \
    --webroot-path=/var/www/certbot \
    --email $EMAIL \
    --agree-tos \
    --no-eff-email \
    -d $DOMAIN \
    -d www.$DOMAIN

# Останавливаем временный nginx
echo "🛑 Останавливаем временный nginx..."
docker stop temp-nginx
docker rm temp-nginx

# Копируем сертификаты в правильное место
echo "📋 Копируем сертификаты..."
# Проверяем, существуют ли уже сертификаты
if [ -f "nginx/ssl/cert.pem" ] && [ -f "nginx/ssl/key.pem" ]; then
  echo "⚠️  Сертификаты уже существуют в nginx/ssl/"
  read -p "Перезаписать существующие сертификаты? (y/N): " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Отменяем копирование сертификатов"
    exit 1
  fi
fi

cp certbot/conf/live/$DOMAIN/fullchain.pem nginx/ssl/cert.pem
cp certbot/conf/live/$DOMAIN/privkey.pem nginx/ssl/key.pem

# Обновляем конфигурацию nginx с правильным доменом
echo "⚙️  Обновляем конфигурацию nginx..."
sed "s/your-domain.com/$DOMAIN/g" nginx-prod.conf > nginx/sites-enabled/default.conf

# Удаляем временную конфигурацию
rm nginx/sites-available/temp-ssl

echo ""
echo "✅ SSL сертификаты успешно настроены!"
echo "🔒 Сертификаты находятся в nginx/ssl/"
echo "📝 Конфигурация nginx обновлена для домена: $DOMAIN"
echo ""
echo "🚀 Теперь можете запустить продакшен с помощью:"
echo "   docker compose -f docker-compose.prod.yml up --build -d"
echo ""
echo "📅 Не забудьте настроить автообновление сертификатов!"
echo "   Добавьте в crontab: 0 12 * * * /path/to/renew-ssl.sh"
