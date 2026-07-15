# Use the official PHP 8.2 image
FROM php:8.2-fpm-alpine

# Set working directory
WORKDIR /var/www/backend

# Install system dependencies and PHP extensions
RUN apk add --no-cache \
    libpng-dev \
    libjpeg-turbo-dev \
    libwebp-dev \
    libxpm-dev \
    libxml2-dev \
    libzip-dev \
    && docker-php-ext-configure gd --with-jpeg --with-webp --with-xpm \
    && docker-php-ext-install gd zip pdo pdo_mysql xml \
    && apk del libpng-dev libjpeg-turbo-dev libwebp-dev libxpm-dev libxml2-dev libzip-dev

# Copy composer.lock and composer.json
COPY composer.lock composer.json ./

# Install Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
    && composer install --no-dev --optimize-autoloader

# Copy application source
COPY . .

# Expose the port
EXPOSE 9000

# Start the PHP-FPM server
CMD ["php-fpm"]