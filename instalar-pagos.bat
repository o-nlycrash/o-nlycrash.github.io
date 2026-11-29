@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==== Ciudad OnlyCrash: instalar pagos con Stripe ====
echo Necesitas tener Node.js instalado (nodejs.org, version LTS).
echo.
call npm install -g firebase-tools
echo.
echo Se abrira el navegador: entra con tu Gmail del proyecto ciudad-onlycrash.
call firebase login
cd functions
call npm install
cd ..
echo.
echo Ahora pega tu CLAVE SECRETA de Stripe (empieza con sk_test_ o sk_live_) y presiona Enter.
echo La encuentras en dashboard.stripe.com - Desarrolladores - Claves de API. No se la pases a nadie.
call firebase functions:secrets:set STRIPE_SECRET_KEY
echo.
call firebase deploy --only functions,firestore:rules
echo.
echo ==== Listo. Ya puedes probar la compra de monedas en el juego. ====
pause
