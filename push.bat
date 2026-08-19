@echo off
echo ===================================
echo   Wysylanie zmian na GitHub Pages
echo ===================================
echo.

set /p msg="Wpisz opis zmian (commit message): "

if "%msg%"=="" set msg="Update site"

git add .
git commit -m "%msg%"
git push

echo.
echo ===================================
echo   Gotowe! Zmiany wyslane.
echo ===================================
pause