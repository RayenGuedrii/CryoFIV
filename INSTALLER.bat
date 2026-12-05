@echo off
chcp 65001 >nul
title Installation - CryoFIV
cd /d "%~dp0"

echo ===================================================
echo    INSTALLATION DE CryoFIV
echo ===================================================
echo.
echo Cette operation peut prendre quelques minutes.
echo Ne fermez pas cette fenetre.
echo.

echo [1/4] Nettoyage de l'ancienne installation...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo      Termine.
echo.

echo [2/4] Suppression d'eventuels proxy bloquants...
call npm config delete proxy >nul 2>&1
call npm config delete https-proxy >nul 2>&1
echo      Termine.
echo.

echo [3/4] Telechargement et installation (patientez)...
call npm install
if errorlevel 1 goto erreur
echo      Termine.
echo.

echo [4/4] Construction de l'application .exe...
call npm run dist
if errorlevel 1 goto erreur
echo.

echo ===================================================
echo    TERMINE !
echo ===================================================
echo.
echo Votre installateur se trouve dans le dossier "dist".
echo Cherchez le fichier qui finit par "Setup 1.0.0.exe"
echo et double-cliquez dessus pour installer l'application.
echo.
echo Ouverture du dossier dist...
start "" "%~dp0dist"
echo.
pause
exit

:erreur
echo.
echo ===================================================
echo    UNE ERREUR S'EST PRODUITE
echo ===================================================
echo.
echo Causes possibles :
echo  - Pas assez d'espace libre sur le disque C: (il faut ~1 Go)
echo  - Pas de connexion internet
echo.
echo Liberez de l'espace disque puis relancez ce fichier.
echo.
pause
exit
