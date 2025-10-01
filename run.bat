@echo off
echo 🍳 Запуск Кулинарной книги...
echo.

:: Проверяем наличие Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python не найден! Установите Python 3.x
    pause
    exit /b 1
)

:: Устанавливаем зависимости
echo 📦 Установка зависимостей...
pip install -r requirements.txt

:: Запускаем приложение
echo 🚀 Запуск Flask приложения...
echo Откройте браузер и перейдите по адресу: http://localhost:5000
echo.
python app.py
pause
