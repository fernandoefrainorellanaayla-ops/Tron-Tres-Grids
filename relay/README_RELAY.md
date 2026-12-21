# Cómo conectar el crossplay (PC + teléfono) cuando el juego está en Netlify / GitHub / APK

**Netlify, GitHub Pages y el APK solo sirven archivos**: no pueden ejecutar el relé del multijugador (un programa Python que reenvía mensajes por WebSocket). Hay que **alojar el relé en otro sitio** y decirle al juego su dirección. El relé no guarda nada: solo reenvía posición, nombre, color y chat.

## Opción A (recomendada): relé gratuito en Render (todo en la nube)
1. Sube este proyecto a GitHub (ya lo hiciste). El archivo `render.yaml` ya está en la raíz.
2. En https://render.com crea cuenta → **New → Blueprint** → elige tu repositorio → **Apply**. (O **New → Web Service**: runtime *Python*, build command `echo ok`, start command `python server/mp_relay.py`, plan *Free*.)
3. Cuando termine verás una dirección como `https://tron-relay.onrender.com`. Ábrela en el navegador: debe decir **«TRON multiplayer relay OK»**.
4. Tu dirección para el juego es la misma con `wss://`: **`wss://tron-relay.onrender.com`**.
5. Dásela al juego de **una** de estas formas:
   * **Fija para todos (recomendado):** edita `build-config.js` en tu repositorio y pon `window.TRON_MP_URL = 'wss://tron-relay.onrender.com';`. Netlify se vuelve a publicar solo. Para el APK, vuelve a ejecutar el workflow *Android APK* (o define en GitHub **Settings → Secrets and variables → Actions → Variables** una variable `TRON_MP_URL` con esa dirección).
   * **A mano:** en el juego abre 🌐 y escribe la dirección en el campo del servidor.
6. En cada dispositivo (Netlify en la PC y el APK en el teléfono): 🌐 → uno pulsa **CREAR SALA** y comparte el código de 5 letras; el otro lo escribe y pulsa **UNIRSE**. Usad **IR CON** para encontraros.

> **Plan gratuito de Render:** el servicio se "duerme" tras ~15 min sin uso y tarda 30–60 s en despertar. Si 🌐 dice que no pudo conectar, abre la dirección `https://...onrender.com` en el navegador, espera a ver «relay OK» y vuelve a intentar.

## Opción B: tu PC como relé + túnel (sin cuentas de alojamiento)
1. En tu PC: `python server/npc_ai_server.py` (abre el relé en el puerto 8766 si el juego está en el 8765).
2. Instala `cloudflared` y ejecuta `cloudflared tunnel --url http://localhost:8766`: te da una dirección `https://xxxx.trycloudflare.com`.
3. Tu dirección para el juego es **`wss://xxxx.trycloudflare.com`** (cambia cada vez que lo reinicias). Pásala como en el paso 5 de la opción A.
Solo funciona mientras tu PC y el túnel estén encendidos.

## Misma Wi-Fi (sin Internet)
`python server/npc_ai_server.py --lan` y en el teléfono usa `ws://IP-DE-TU-PC:8766`. Desde una página **https** (Netlify) los navegadores bloquean `ws://`; usa `wss://` (opciones A o B) o abre el juego desde `http://IP-DE-TU-PC:8765`. El **APK** sí permite `ws://`.

## Seguridad: variable `MP_ORIGINS` (modo de orígenes restringidos)
Por defecto el relé alojado acepta conexiones desde **cualquier página** (`MP_ORIGINS=*`), porque no guarda datos ni ejecuta nada; solo tiene límites de salas (80), jugadores por sala (8), tamaño de mensaje (2 KB), velocidad (40 mensajes/s) y conexiones por IP (8).
Con el **modo de orígenes restringidos** le dices al relé *desde qué páginas* aceptar jugadores, por ejemplo `MP_ORIGINS=https://mi-juego.netlify.app,https://localhost` (`https://localhost` es el origen del APK de Capacitor). Cualquier otra página que intente conectarse recibe un rechazo (403). Sirve para que nadie use tu relé desde un sitio ajeno. En Render se cambia en **Environment → MP_ORIGINS**.

## Problemas frecuentes
| Síntoma | Causa y solución |
|---|---|
| «necesitas una dirección wss://» | Estás en una página https con una dirección `ws://`. Usa `wss://`. |
| «no se pudo conectar» | Relé dormido (Render gratis), dirección mal escrita, o `MP_ORIGINS` no incluye tu página. |
| «No existe la sala» | Código mal escrito, o el relé se reinició (las salas viven en memoria): crea una nueva. |
| Funciona en PC pero no en el APK | Falta la dirección en el APK: vuelve a ejecutar el workflow con `TRON_MP_URL` o escríbela a mano en 🌐. |
