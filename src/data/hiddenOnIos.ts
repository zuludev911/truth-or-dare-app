/**
 * Cartas que no salen en la edición de iOS (ver games/edition):
 * - las de Parejas más subidas de tono;
 * - las de los niveles Picante de Yo nunca y ¿Quién…? que hablan de fotos
 *   íntimas, de desnudez, de dormir con desconocidos o de "amigos con derechos".
 * El resto es romántico y de coqueteo, apto para la App Store. Verdad o Reto
 * Picante no usa esta lista: tiene su propio mazo (data/picante.ios.ts).
 */
export const HIDDEN_CARDS_IOS = new Set<string>([
  "Dale un beso a tu pareja en la parte de su cuerpo que más te guste.",
  "Haz un striptease lento... pero quitándote capas de ropa exageradas (bufanda, chaqueta, etc.).",
  "Con un hielo en la boca, dibuja un corazón en el cuello de tu pareja.",
  "Escribe con chocolate en su espalda lo que más te gusta de vuestra relación y luego... ¡límpialo con un beso!",
  "Dale a tu pareja un beso en el lugar más inesperado de su cuerpo",
  "Haz un masaje sensual en los pies de tu pareja por 2 minutos",
  "¿Qué detalle pequeño mío te parece inexplicablemente sexy?",
  "Si mañana despertáramos intercambiando cuerpos, ¿qué sería lo primero que harías con el mío?",
  "¿Qué es lo más sexy que he hecho sin darme cuenta?",
  // Yo nunca y ¿Quién…? Picante
  "Yo nunca he mandado una foto atrevida.",
  "Yo nunca he dormido en casa de alguien a quien acababa de conocer.",
  "Yo nunca he tenido un sueño atrevido con alguien de esta habitación.",
  "Yo nunca me he ido de una fiesta con alguien a quien no conocía al llegar.",
  "Yo nunca he hecho una videollamada atrevida.",
  "Yo nunca he tenido un \"amigo con derechos\".",
  "Yo nunca he hecho un baile sensual para alguien.",
  "Yo nunca me he bañado sin ropa en el mar o en una piscina.",
  "Yo nunca he guardado una foto atrevida de alguien.",
  "Yo nunca he tenido una noche que preferiría no recordar.",
  "Yo nunca he inventado una excusa para quedarme a dormir en casa de alguien.",
  "Yo nunca he hecho un striptease.",
  "Yo nunca he tenido un sueño atrevido con una persona famosa.",
  "Yo nunca he tenido una cita de una sola noche y no he vuelto a ver a esa persona.",
  "¿Quién es más probable que mande una foto atrevida por error?",
  "¿Quién es más probable que baile de forma sensual sin una pizca de vergüenza?",
  "¿Quién es más probable que haga un striptease en una despedida de soltero?",
  "¿Quién es más probable que termine la noche en casa de otra persona?",
  "¿Quién es más probable que tenga una foto comprometedora en el celular ahora mismo?",
  "¿Quién es más probable que le diga que sí a una propuesta indecente?",
  "¿Quién es más probable que tenga un amigo con derechos?",
  "¿Quién es más probable que se bañe en el mar sin ropa?",
  "¿Quién es más probable que se despierte sin recordar a quién le escribió anoche?",
  "¿Quién es más probable que se vaya con alguien del grupo si se le presenta la oportunidad?"
]);
