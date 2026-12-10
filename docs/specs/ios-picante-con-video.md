# iOS: Picante desbloqueable con video

Decisión (2026-12-10): en la edición de iOS, **Picante** vuelve a estar disponible, pero con un mazo de
coqueteo y romance (sin contenido sexual) y **bloqueado con un video recompensado**, como en Android lo
están Extremo y Chicas. Android no cambia: Picante sigue libre allí.

Historial que condiciona todo: Apple rechazó la 1.4.0 (37) por 4.3(b) "juego de beber", 1.1 contenido
objetable en la ficha, 2.1 (no vio el aviso ATT) y 2.3.7 ("Gratis" en las capturas). Reincidir tiene
costo: revisiones más largas y riesgo para la cuenta. Ver `games/edition.ts`.

## Qué cambia en la app

- `games/edition.ts`: Picante deja de estar en `HIDDEN_ON_IOS` (siguen ocultos Extremo y Chicas).
- `constants.ts`: la categoría Picante de Verdad o Reto lleva `locked: IOS_EDITION`.
- `data/picante.ios.ts` + `data/retos/ios/picante-*.json`: mazo propio de iOS (35 + 36 cartas). Metro usa
  `picante.ios.ts` en iOS, así que el mazo explícito de Android no entra en el bundle de iOS.
- `data/hiddenOnIos.ts`: se quitan en iOS las cartas de Yo nunca y ¿Quién…? Picante que hablan de fotos
  íntimas, desnudez, dormir con desconocidos o "amigos con derechos".
- Textos del modal de desbloqueo sin la palabra "adultos" en iOS.
- Clave de desbloqueo nueva `lastUnlockTimePicante` (`utils/index.ts`). La duración es la de Remote Config
  (`rewarded_unlock_hours`, 2 h).
- Sigue siendo gratis: Clásico, Parejas y Amigos (y Santa secreto en persona). Nada del juego básico queda
  detrás de un anuncio.

Criterio de las cartas de iOS: coqueteo, citas, piropos, besos suaves, baile y romance. Fuera: actos
sexuales, partes íntimas, desnudez o desvestirse, juguetes, fotos íntimas, gemidos, mordiscos o chupones,
fetiches y cualquier lenguaje de tragos ("toma", "doble"). Al agregar cartas, pasar la revisión con ese
criterio.

## Cómo se publica (importante)

- **No va por OTA.** Es una función nueva de iOS: debe pasar por revisión con un build nuevo (guías
  2.3.1 y 3.3.1(b), y la advertencia de Apple por reenvíos). El OTA sale de `main` hacia el runtime
  1.4.0, que incluye iOS: si esto entra a `main` antes de que salga la 1.4.1, el siguiente OTA lo
  entregaría a los iPhone sin revisión.
- Por eso la rama se basa en `release/1.4.1` (PR #52) y entra con ella. Orden: mergear este PR a
  `release/1.4.1`, hacer el build iOS 1.4.1 y enviarlo a revisión, y solo entonces mergear el #52 a `main`.

## Cambios en App Store Connect para que lo aprueben

1. **Clasificación por edad** (cuestionario nuevo): responder con honestidad. "Temas sexuales o
   desnudez": ninguno; "Temas maduros o sugerentes": poco frecuente / leve (coqueteo); "Alcohol, tabaco o
   drogas": ninguno (la edición de iOS no tiene tragos). Mantener la clasificación que da el cuestionario;
   no forzarla a la baja.
2. **Notas para el revisor** (campo "Notas"): "Verdad o Reto > Elige una categoría > Picante. La categoría
   se desbloquea viendo un video recompensado de AdMob; Clásico, Parejas y Amigos son libres. Picante es
   un mazo de coqueteo y romance, sin contenido sexual ni alcohol. No requiere cuenta ni inicio de sesión.
   Si el video no carga, la categoría se desbloquea sola." Confirmar antes de enviar que ese último
   comportamiento (acceso libre si no hay anuncio) funciona en iOS.
3. **Descripción**: añadir una frase clara de que algunas categorías se desbloquean viendo un video. No
   usar "Gratis" (2.3.7). No usar "picante", "sexy", "adultos" ni "hot" en descripción, subtítulo, texto
   promocional ni palabras clave; hablar de "coqueto", "citas" y "romance".
4. **Capturas de pantalla**: las de la 1.4.0 (37) ya tuvieron problemas (1.1, 2.3.7). Generar capturas
   nuevas de la edición de iOS. No mostrar la categoría Picante ni el modal de desbloqueo como gancho; sin
   la palabra "Gratis" ni referencias a alcohol.
5. **Qué hay de nuevo**: texto neutro ("Nueva categoría coqueta y mejoras").
6. **Privacidad de la app**: sin cambios por Picante. Verificar que sigue igual: anuncios no
   personalizados, sin rastreo, y "Otro contenido del usuario" ya declarado por Santa secreto a distancia.
7. **Cumplimiento / exportación**: igual que la 1.4.0 (`usesNonExemptEncryption: false`).
8. **Anuncios**: confirmar que la unidad recompensada de iOS (`ADMOB_IOS_REWARD_ID`) está activa en
   AdMob y que el mensaje de consentimiento (UMP) sigue configurado como en la 1.4.0.

## Si Apple lo rechaza

Plan B de una línea: volver a poner `"picante"` en `HIDDEN_ON_IOS` (`games/edition.ts`) y reenviar sin
Picante. No reenviar sin cambios ni discutir por el contenido: el riesgo es la cuenta. Avisar a Apple en
Resolution Center solo si la razón del rechazo es un error de revisión claro.
