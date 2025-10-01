#!/bin/bash

echo "🍳 Запуск Кулинарной книги..."
echo

# Проверяем наличие Python
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "❌ Python не найден! Установите Python 3.x"
    exit 1
fi

# Определяем команду Python
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
    PIP_CMD="pip3"
else
    PYTHON_CMD="python"
    PIP_CMD="pip"
fi

echo "📦 Установка зависимостей..."
$PIP_CMD install -r requirements.txt

echo "🚀 Запуск Flask приложения..."
echo "Откройте браузер и перейдите по адресу: http://localhost:5000"
echo

$PYTHON_CMD app.py
