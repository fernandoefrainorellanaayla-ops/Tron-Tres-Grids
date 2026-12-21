# TRON · Las Grids

Juego de exploración basado en **Tron (1982)**, **Tron: Legacy (2010)**, **Tron: Uprising**, **Tron: Ares (2025)** y contenido de **Tron 2.0, Tron: Evolution, Tron: Identity, Tron: Catalyst** y el cómic **Tron: Betrayal** (cada fuente está marcada en el Atlas; Tron 2.0 está en continuidad alternativa).

**Introducción:** una secuencia de apertura inspirada en *Tron: Ares* (cursor de bloque, comandos en letras gigantes, explosión de líneas rojas, sala de rejilla láser donde se construye tu programa y cierre `--start`), seguida de la génesis de las Grids. En teléfono se reproduce sola; en PC escribes con cualquier tecla (Tab: automático, Esc: saltar).

**Lenguajes:** el juego es **JavaScript puro** (Canvas 2D y WebAudio, sin motor ni librerías) + **HTML/CSS**. **Python** (solo biblioteca estándar) para el servidor de IA de los NPC y el relé de multijugador. El APK de teléfono se envuelve con **Capacitor**.

---------------------------------------------------------------------------

## 1) ¿Qué hay que instalar?

| Para qué | Qué necesitas |
|---|---|
| Jugar | **Nada.** Un navegador moderno (Chrome, Edge o Firefox). |
| IA de los NPC y multijugador en PC | **Python 3.9+** (https://www.python.org/downloads/, en Windows marca *Add python.exe to PATH*). Ningún paquete extra. |
| IA en la nube (opcional) | Una clave de API de Gemini, Claude, DeepSeek u OpenAI. |
| IA local gratis (opcional) | `pip install llama-cpp-python` y `python server/descargar_modelo.py` (~1 GB). |
| IA **sin Python** (teléfono o PC) | Nada: abre **⚙ Ajustes de IA** y pega tu clave (modo *Directo*). |
| APK de Android | Cuenta de GitHub (el workflow lo compila en la nube) o Android Studio. Ver `mobile/README_APK.md`. |

Sin ninguna IA el juego funciona igual: los NPC responden con frases propias de su personaje.

## 2) Cómo iniciar

* **Windows:** doble clic en `iniciar.bat` → `http://localhost:8765/`. **Linux/macOS:** `./iniciar.sh`.
* **Desde el teléfono (misma Wi-Fi):** `python server/npc_ai_server.py --lan` y abre la dirección que muestra en el teléfono.
* **Dos versiones desde el mismo código:** `python tools/build.py` genera `build/web` (solo controles de PC) y `build/mobile/www` (controles táctiles, PWA, gráficos algo más ligeros) listas para publicar o para Capacitor.

## 3) Configurar la IA de los NPC (elige UNA opción)

**A. Nube con servidor Python.** Copia `server/config.local.bat.example` a `server/config.local.bat`, quita el `REM` de tu proveedor y pega la clave. La clave se queda en tu PC y nunca llega al navegador.
**B. Modelo local.** `pip install llama-cpp-python` y `python server/descargar_modelo.py` (Qwen2.5-1.5B-Instruct, Apache-2.0).
**C. Sin Python (directo).** **⚙ Ajustes de IA → Directo**: elige proveedor, pega tu clave y (opcional) el modelo. Se guarda solo en ese dispositivo. Alternativa: **Servidor**, escribiendo la URL de tu PC (`http://192.168.x.x:8765`).
**D. Avanzado.** `server/config.example.json` → `server/config.json`.

> **Gemini:** Google retira modelos con el tiempo (`gemini-2.5-flash` se cerró a finales de 2026). El juego usa por defecto `gemini-flash-lite-latest` y, si el modelo falla (404/503/400), **consulta la lista de modelos de tu clave y elige uno válido automáticamente**. Si algo falla, el estado de IA muestra el **error real** (clave inválida, sin cuota, etc.).

## 4) Controles

| PC | Acción |
|---|---|
| WASD | Moverse · **SHIFT** Esquiva Táctica (tras ganarla) |
| Clic / ESPACIO | Lanzar disco (clic der.: segundo disco) · en tanques: disparar |
| E | Interactuar (hablar, entrar, portales, arenas, carreras; mantener E para hackear o reparar) |
| V | Montar / bajar del ciclo de luz · ← → ↑ ↓ conducir |
| Q diario · M atlas · I mejoras · **K contactos (amigos)** · **P Disco de Salto** · **O multijugador** | 1-4 consumibles · **Y** Reescritura · **F** Jaula de Faraday · **H** Inyección de Script · B bloom · X sonido |
| Tab (en la terminal de la intro) | Escritura automática |

**Teléfono:** joystick izquierdo, botón **DISCO** (apunta solo al enemigo más cercano; también puedes tocar la pantalla), E, CICLO, botones de habilidades (aparecen al desbloquearlas) y barra superior MISIONES / MAPA / 🛒 / ♥ / 🌐 / ✕. La terminal de la intro escribe sola. El minijuego de Mr. U se juega **dentro del juego** con botones táctiles (▲▼ carriles, ◀▶ distancia, 🔥 llama).

## 5) Historia y misiones — CRONOLOGÍA (haz las misiones en este orden)

> **Dentro del juego:** el diario (**Q**) trae una **«Ruta de la historia»** con este mismo orden. Cada paso aparece como ✔ hecho, ▶ en curso, ➜ disponible (te dice **con quién hablar y dónde**) o 🔒 bloqueado (te dice **qué misión falta antes**). El paso con fondo azul es el siguiente que te toca. Los NPC también muestran 🔒 en las misiones que aún no puedes aceptar.
> La dificultad empieza en **Normal** (puedes elegir Fácil/Difícil) y la **Amenaza** sube poco a poco con la historia y el tiempo jugado. ★ = misión de la historia principal.

### Paso 0 · Comienzo
Intro → personaliza tu programa → entrenamiento de Julian (o sáltalo) → apareces en la **Plataforma de Llegada** de la Grid 1982. Ya tienes activa *Entrenamiento Tron I: Reflejos* (derrota a 1 guardia; Tron está en la Torre I/O): sirve de calentamiento.

### ACTO 1 · Grid ENCOM 1982 (Flynn y Tron)
| # | Misión | Con quién | Qué hacer | Recompensa |
|---|---|---|---|---|
| 1 | ★ Un Usuario en el Sistema | Kevin Flynn (Plataforma de Llegada) | Habla con Tron (Torre I/O) y gana un duelo de discos en una arena | 🌀 Esquiva Táctica (SHIFT) |
| 2 | ★ Muros de Luz | Tron (Torre I/O) | Gana una batalla de ciclos (Arena de Ciclos de Luz) y llega al Muelle del Solar Sailer | 🛡 Protocolo de Seguridad |
| 3 | ★ El Mensaje de Flynn | Kevin Flynn | Llega a la Torre I/O, habla con Dumont y derrota a 4 guardias en 2 min | ✍ Reescritura (Y) |

*Opcional durante el Acto 1:* las 3 misiones de **Mr. C**, *Viajero de Grids*, las de Yori y Ram. Gasta bits en el Terminal de Mejoras (**I**) antes de seguir.

### ACTO 2 · Grid de Flynn (2010) — viaja por el portal 1982 → 2010
Antes de la traición solo están las misiones de este arco; las demás de la Grid 2010 salen con 🔒 hasta el paso 9.
| # | Misión | Con quién | Qué hacer |
|---|---|---|---|
| 4 | ★ La Grid Perfecta de Flynn | Flynn (Flynn's Arcade) | Habla con CLU y con Tron en Tron City |
| 5 | ★ CLU Prueba una Idea | CLU | Inspecciona La Armería, la Light Cycle Grid y la Game Arena |
| 6 | ★ El Milagro de los ISO | Flynn | Defiende el Faro del Mar de Simulación durante 50 s |
| 7 | ★ Cada Vez Más Perfecto | Tron | Termina entre los 2 primeros en el Circuito de Tron City y derrota a 5 centinelas en 150 s |
| 8 | ★ Las Pruebas de Tron | Tron | Resuelve 3 desafíos de programación y habla con Flynn |
| 9 | ★ **La Traición de Clu** | Flynn | Resiste junto a Tron (4 min). **La Grid cambia para siempre** |
| 10 | ★ El Exilio de Flynn | Kevin Flynn (tras la traición) | Escóltalo hasta su refugio en las Outlands → recibes el 🌀 **Disco de Salto (P)** |
| 11 | ★ El Último Deber de Tron | Tron (tras la traición) | Escóltalo hasta la Cueva de la Soledad |

**Tras la traición se desbloquean (en cualquier orden):** las misiones de Uprising/Legacy/Evolution de la Grid 2010 (Beck, Rinzler, Able, Anon → Abraxas…). Después vuelve con Tron a la Torre I/O para *El Legado de Rinzler: Doble Disco* (necesita las 4 misiones de entrenamiento de Tron; consiste en derrotar a 5 gladiadores).

### ACTO 3 · Grid de Dillinger (2025) — usa el Disco de Salto (P) o el portal
| # | Misión | Con quién | Qué hacer | Recompensa |
|---|---|---|---|---|
| 12 | ★ Código de Permanencia I: Rumores en Alaska | Eve Kim (Laboratorio de Permanencia) | Entra al Puesto de Flynn en Alaska | 300 ◈ |
| 13 | ★ Código de Permanencia II: La Oficina de Flynn | Kevin Flynn (manifestación, Servidor ARQ de Flynn) | Entra a la Oficina Original de Flynn | 500 ◈ + Fragmento 1/2 |
| 14 | ★ Código de Permanencia III: Athena | Athena (Campo de Entrenamiento de Ares) | Derrota a la réplica de Athena | 800 ◈ + Fragmento 2/2 |
| 15 | ★ Código de Permanencia IV: Inmunidad Digital | Ares (Campo de Entrenamiento de Ares) | Llega al Puerto de Materialización | ✨ Código de Permanencia (inmunidad a la degradación) |

### ACTO 4 · Arq Grid — portal desde el Servidor ARQ de Flynn (Grid 2025)
| # | Misión | Con quién | Qué hacer |
|---|---|---|---|
| 16 | ★ Glitch en Vertical Slice | Query | Habla con Exo, termina entre los 2 primeros en el Circuito de Vertical Slice y examina la Grieta de Glitch |
| 17 | ★ Memorias de Cass | Cass (El Repositorio) | Recoge 5 fragmentos de datos en 3 min y vuelve con Cass |
| 18 | ★ La Arena del Core | Conn (Cuartel del Core) | Gana una batalla libre en la Arena 4A y habla con Conn → **fin de la historia principal** |

### Programas especiales (en cualquier momento; 3 misiones cada uno)
Están **ocultos**: sus cuartos se descubren explorando los bordes del mapa (las puertas parpadean con símbolos).
| Programa | Dónde | Recompensa |
|---|---|---|
| Mr. C | Grid 1982, esquina noreste junto al mar | Maestría Electrostática |
| Mr. L | Grid 2010, esquina sureste de las Outlands | Mente Analítica (al terminar los desafíos **vuelve a hablar con Mr. L**) |
| Mr. E | Red ENCOM-fCon 2003 (portal junto a la Torre I/O de 1982), esquina noreste | Jaula de Faraday |
| Mr. R | Arq Grid (portal desde el Servidor ARQ de la Grid 2025), esquina suroeste | Control PID |
| Carlos Compiler | Grid 2025, esquina sureste | Dominio del Código |
| Mr. U | Aparece al azar en cualquier mapa | Bicicleta de Mr. U |

**Si te pierdes:** abre el diario (**Q**) y mira la «Ruta de la historia»: el paso con fondo azul es el siguiente. Las misiones secundarias nunca bloquean la historia; puedes hacerlas cuando quieras.

## 6) Programas especiales y sus habilidades

| Programa | Dónde | Habilidad |
|---|---|---|
| **Mr. U** | Aparece al azar en cualquier mapa | Minijuego «Ghost Rider» → **Bicicleta de Mr. U** (ciclo 16, estela de fuego) |
| **Mr. C** (cola de caballo y lentes) | Grid 1982, cámara secreta del mar | **Maestría Electrostática** |
| **Mr. L** (bigote y lentes) | Grid 2010, observatorio en las Outlands | **Mente Analítica** (3 misiones: desafíos de matemática, 3 blancos con rebote, circuitos y **volver a hablar con Mr. L** para recibirla) |
| **Mr. E** (lentes) | Red ENCOM-fCon 2003, Sala de Transformadores | **Jaula de Faraday** (F) |
| **Mr. R** | Arq Grid, Sala de Control de Procesos | **Control PID** (pasiva) |
| **Carlos Compiler** | Grid 2025, Sala de Compilación (oculta) | **Dominio del Código** (H) |

Todos los NPC, dónde aparecen y qué recompensa dan: `LISTADO_NPCS.md`.

## 7) Mundos, actividades y eventos

* **8 mapas:** Grid 1982, Red ENCOM-fCon 2003 (Tron 2.0), Grid 2010, Grid 2025, Arq Grid (Identity/Catalyst) y 3 **mundos reales** (1982, 2010, 2025) con su propia salida. Antes de cruzar un portal tu programa **levanta el disco** bajo un haz de luz y luego se **digitaliza con un efecto distinto por época** (escaneo láser, cubos y vórtice, láser de partículas, glitch).
* **Carreras de ciclos** (7 circuitos con checkpoints, vueltas, rivales con IA, premios por puesto y apuestas) en las líneas de salida del mapa (🏁).
* **Batallas de ciclos en arena grande** (≈7 veces más espacio, con zoom): **clásica** (giros de 90°) y **libre** (las estelas se desvanecen).
* **Batalla de tanques** (3 oleadas, muros, tanques ligeros y pesados; en táctil apunta solo).
* **Eventos aleatorios con aviso en pantalla (10 tipos):** *Falla de la Grid* (partes del suelo se caen; repara el nodo manteniendo E), *Carrera ilegal* y *Torneo ilegal de discos* (participa o mira) con **redadas** (si te atrapan: **pagar la multa o aceptar la anulación**), *Apagón*, *Tormenta de datos* (viento y rayos), *Cápsula de suministros*, *Rescate de un programa*, *Recognizer que escanea la zona*, *Retador* (duelo de discos) y *Ladrón de datos* (persíguelo).
* **Confirmación:** al elegir una carrera, arena o batalla el juego pide **CONFIRMAR** antes de empezar (y en el teléfono se ignoran los toques accidentales justo al abrir una ventana).
* **Mundo con vida:** ciudadanos que pasean y ciclos que circulan.
* **Compañeros (K):** invita hasta 2 amigos (Tron, Beck, Quorra, Jet, Exo…): te siguen a pie o en ciclo, luchan, comentan y puedes ir juntos a un lugar. En la Grid 2010 tras la traición Tron "está muerto" y se oculta en lugares públicos.

## 8) Multijugador en línea con crossplay (PC + teléfono)

**Importante:** Netlify, GitHub Pages y el APK solo sirven archivos; el relé de multijugador (un programa Python con WebSockets) hay que **alojarlo aparte** (Render gratis, o tu PC con un túnel). Guía completa con pasos: **`relay/README_RELAY.md`** (incluye `render.yaml` listo para Render).
1. Aloja el relé (p. ej. Render) y obtén su dirección `wss://...`.
2. Ponla en `build-config.js` (`window.TRON_MP_URL = 'wss://...'`), en la variable `TRON_MP_URL` del workflow del APK, o escríbela a mano en 🌐.
3. Cada jugador pulsa **🌐** (tecla **O**): uno **CREA SALA** y comparte el código de 5 letras; el otro lo escribe y pulsa **UNIRSE**. Os veis en el mapa (nombre, forma y color), podéis **chatear**, mandar emotes y usar **IR CON** para encontraros aunque estéis en mapas o interiores distintos.
Con `python server/npc_ai_server.py --lan` el relé corre en tu PC (puerto del juego + 1) para jugar en la misma Wi-Fi. **Seguridad:** límites de salas, jugadores, tamaño, velocidad y conexiones por IP; con `MP_ORIGINS` puedes restringir desde qué páginas se acepta (modo de orígenes restringidos).
Cada uno conserva su propia partida; solo se comparten posición, apariencia y chat.

## 9) Sistema económico
Los **bits** (◈) se ganan al derrotar enemigos, recoger bits (lluvias de bits, drops), ganar arenas (+200 duelo / +250 ciclos), completar misiones y apostando. Se gastan en:

* **Terminal de Mejoras** (tecla **I** o botón 🛒; no disponible durante el entrenamiento ni en pleno combate):
  * **9 mejoras por niveles** (precio = base × 1,6 por cada nivel): Vitalidad, Potencia del Disco, Propulsores, Blindaje, Retorno del Disco, Regeneración, Motor del Ciclo, Botín (+% bits) e Imán de Datos (radio de recogida).
  * **Estilo**: estela del ciclo (blanca, oro, vacío, arcoíris, infierno), estilo de disco (doble anillo, hoja hexagonal, llama, iónico), aura (chispas, voxels, órbita, pulso) y color de acento. Se compran una vez y se equipan cuando quieras.
  * **Consumibles** (máx. 9 de cada uno, teclas **1-4**): Cápsula de Energía (+60 % vida), Pulso EMP (aturde y daña en 450 px), Escudo de Fase (invulnerable 6 s) y Amplificador de Bits (×2 durante 60 s).
  * **Oferta relámpago**: cada 150 s un artículo al azar baja un 25 %.
  * **Estadísticas**: bits ganados/gastados, enemigos, mejoras, estilos y apuestas.
* **Apuestas en las arenas** (50 / 100 / 250 ◈): si ganas recibes el doble; si pierdes o abandonas, lo pierdes.
* **Tiendas de los NPC** (Yori, Sark, Able, Julian, Eve, la Armería): artículos propios que se suman a lo anterior.

Todo se guarda con la partida.



## 10) Versión de teléfono y APK

La interfaz táctil está **diseñada aparte** (menú compacto, ventanas desplazables, avisos pequeños que no tapan los botones; probada en 667×375, 844×390 y 932×430). Como app: icono y pantalla de inicio, pantalla completa, bloqueo horizontal, pantalla encendida y vibración al recibir daño.
**Sin conexión:** el minijuego se carga en memoria al abrir el juego y un *service worker* guarda todos los archivos (PWA; requiere https o localhost). En el **APK** los archivos van dentro de la app, así que todo funciona sin internet salvo la IA y el multijugador. Guía paso a paso: `mobile/README_APK.md` (PWA, GitHub Actions o Android Studio).

## 11) Estructura

```
index.html · iniciar.bat/.sh · LISTADO_NPCS.md · manifest.webmanifest · sw.js · build-config.js
css/   main hud menus dialogs mobile            js/   core platform difficulty fx gfx_chars gfx_world entities
js/data/ locations expansion interiors npcs npcs2 quests story        systems_combat systems_core
js/    missions activities life companions abilities multiplayer special market ui intro tutorial touch ai_direct main
minigames/ghost-ride.html   relay/README_RELAY.md · render.yaml   server/ npc_ai_server.py ai_providers.py mp_relay.py descargar_modelo.py   tools/ build.py make_listing.py
mobile/ (Capacitor + guía del APK)  assets/ (icono y splash)  .github/workflows/android.yml
```

## 12) Qué está y qué no (estado honesto)

**Probado en navegador automatizado:** arranque, intro y terminal, tutorial, los 8 mapas y 67 interiores, el arco de Flynn/Tron completo (traición, exilio y Disco de Salto), las cadenas de Mr. L, Mr. C, Carlos, Mr. E y Mr. R, la animación del portal, los 4 estilos de digitalización, carreras, arenas grandes, tanques, fallas, apagón, carreras/torneos ilegales con redada y arresto, ciudadanos, guardado/carga, mercado, la versión móvil (en 3 tamaños de teléfono, minijuego táctil y sin conexión), la IA directa (con APIs **simuladas**, incluida la detección automática del modelo de Gemini) y el multijugador (dos clientes + pruebas de seguridad del relé).
**No probado (no puedo desde este entorno):** el APK real (compilación y firma), llamadas reales a Gemini/OpenAI/DeepSeek/Claude, llama.cpp y la descarga del modelo, `iniciar.bat` en Windows, el rendimiento y el tamaño de los botones en un teléfono real, y el multijugador por Internet fuera de la red local.
**Límites actuales:** en multijugador solo se comparten posición, chat y emotes (las carreras, eventos y misiones son individuales); no están las actividades HyperBall, Light Runners ni Recognizer Run de Tron: Evolution.

## 13) Fuentes verificadas
Wikipedia: Tron: Betrayal, Tron: The Ghost in the Machine, Tron 2.0, Tron: Evolution, Tron: Identity/Catalyst, Tron: Legacy/Uprising/Ares y la lista de personajes de la franquicia; entrevistas y reseñas de Tron: Evolution (PSP/Battle Grids) para las actividades; documentación y avisos de Google sobre el retiro de modelos de Gemini.
