// Preguntas iniciales y los 64 diagnósticos (4 situaciones x 4 deudas x 4 metas) por idioma.
export const PREGUNTAS = {
 "es": [
  {
   "id": "situacion",
   "pregunta": "¿Cómo describirías tu situación económica hoy?",
   "sub": "Respondé con sinceridad: sirve para armar tu plan.",
   "opciones": [
    {
     "label": "Hendy total",
     "desc": "No llego a fin de mes",
     "value": "hendy_total"
    },
    {
     "label": "Ajustado",
     "desc": "Llego pero sin ahorrar nada",
     "value": "ajustado"
    },
    {
     "label": "Estable",
     "desc": "Cubro mis gastos, algo queda",
     "value": "estable"
    },
    {
     "label": "Creciendo",
     "desc": "Ahorro y quiero invertir",
     "value": "creciendo"
    }
   ]
  },
  {
   "id": "deuda",
   "pregunta": "¿Tenés deudas o préstamos activos?",
   "sub": "Incluye cuotas, fiado, préstamos de amigos.",
   "opciones": [
    {
     "label": "Sí, me asfixian",
     "desc": "No puedo con los pagos",
     "value": "deudas_criticas"
    },
    {
     "label": "Sí, manejables",
     "desc": "Pago pero me ajusta",
     "value": "deudas_manejables"
    },
    {
     "label": "Solo una pequeña",
     "desc": "Casi la cancelo",
     "value": "deuda_chica"
    },
    {
     "label": "Sin deudas",
     "desc": "Estoy limpio/a",
     "value": "sin_deudas"
    }
   ]
  },
  {
   "id": "meta",
   "pregunta": "¿Cuál es tu mayor sueño financiero ahora mismo?",
   "sub": "Lo que más querés lograr en los próximos 12 meses.",
   "opciones": [
    {
     "label": "Tener casa propia",
     "desc": "O mejorar donde vivo",
     "value": "casa"
    },
    {
     "label": "Emprender",
     "desc": "Arrancar o crecer mi negocio",
     "value": "emprender"
    },
    {
     "label": "Tranquilidad",
     "desc": "Solo quiero dejar de deber",
     "value": "tranquilidad"
    },
    {
     "label": "Libertad",
     "desc": "Viajar, estudiar, crecer",
     "value": "libertad"
    }
   ]
  }
 ],
 "pt": [
  {
   "id": "situacion",
   "pregunta": "Como você descreveria sua situação financeira hoje?",
   "sub": "Responda com sinceridade: serve para montar seu plano.",
   "opciones": [
    {
     "label": "Hendy total",
     "desc": "Não chego ao fim do mês",
     "value": "hendy_total"
    },
    {
     "label": "Apertado",
     "desc": "Chego mas sem poupar nada",
     "value": "ajustado"
    },
    {
     "label": "Estável",
     "desc": "Cubro meus gastos, sobra algo",
     "value": "estable"
    },
    {
     "label": "Crescendo",
     "desc": "Poupo e quero investir",
     "value": "creciendo"
    }
   ]
  },
  {
   "id": "deuda",
   "pregunta": "Você tem dívidas ou empréstimos ativos?",
   "sub": "Inclui parcelas, fiado, empréstimos de amigos.",
   "opciones": [
    {
     "label": "Sim, me sufocam",
     "desc": "Não consigo pagar",
     "value": "deudas_criticas"
    },
    {
     "label": "Sim, gerenciáveis",
     "desc": "Pago mas aperta",
     "value": "deudas_manejables"
    },
    {
     "label": "Só uma pequena",
     "desc": "Quase quitei",
     "value": "deuda_chica"
    },
    {
     "label": "Sem dívidas",
     "desc": "Estou limpo/a",
     "value": "sin_deudas"
    }
   ]
  },
  {
   "id": "meta",
   "pregunta": "Qual é o seu maior sonho financeiro agora?",
   "sub": "O que você mais quer alcançar nos próximos 12 meses.",
   "opciones": [
    {
     "label": "Casa própria",
     "desc": "Ou melhorar onde moro",
     "value": "casa"
    },
    {
     "label": "Empreender",
     "desc": "Começar ou crescer meu negócio",
     "value": "emprender"
    },
    {
     "label": "Tranquilidade",
     "desc": "Só quero parar de dever",
     "value": "tranquilidad"
    },
    {
     "label": "Liberdade",
     "desc": "Viajar, estudar, crescer",
     "value": "libertad"
    }
   ]
  }
 ]
};
const DIAG = {
 "es": {
  "hendy_total": {
   "deudas_criticas": {
    "casa": {
     "score": 18,
     "titulo": "En el punto más difícil, pero no el final.",
     "resumen": "Tu situación es dura y lo sabés. Las deudas pesan y llegar a fin de mes parece imposible. Pero el hecho de que estés acá ya dice mucho.",
     "fortaleza": "Reconocés tu realidad sin escaparte de ella. Esa honestidad es el primer ingrediente para cambiar.",
     "riesgo": "Con deudas que asfixian y sin llegar a fin de mes, cualquier imprevisto puede empeorar todo.",
     "primer_paso": "Este mes anotá todas tus deudas con el monto exacto. Solo verlas juntas ya es el primer paso."
    },
    "emprender": {
     "score": 22,
     "titulo": "Sueño grande, momento difícil, se puede.",
     "resumen": "Querés emprender pero las deudas frenan todo. No es imposible, pero necesitás un plan que arranque desde donde estás.",
     "fortaleza": "Tener el sueño de emprender en el momento más difícil dice que tenés visión.",
     "riesgo": "Emprender sin estabilidad básica puede sumar más presión. Primero la base.",
     "primer_paso": "Anotá una sola idea de negocio simple que puedas arrancar con menos de 100.000 guaraníes."
    },
    "tranquilidad": {
     "score": 20,
     "titulo": "Querés paz, y es posible conseguirla.",
     "resumen": "Tu meta más urgente es salir de las deudas y tener tranquilidad. Es la meta más honesta y poderosa que podés tener ahora.",
     "fortaleza": "Reconocer que querés tranquilidad antes que crecimiento te pone en el camino correcto.",
     "riesgo": "Sin un plan concreto de pago, las deudas crecen solas.",
     "primer_paso": "Hablá con uno de tus acreedores este mes y pedí un plan de pago."
    },
    "libertad": {
     "score": 19,
     "titulo": "La libertad empieza por ordenar lo de adentro.",
     "resumen": "Soñás con crecer, pero las deudas son el primer obstáculo real. La libertad financiera empieza por dentro.",
     "fortaleza": "Tener metas grandes en el peor momento significa que no te rendiste.",
     "riesgo": "Ignorar la situación actual para enfocarse solo en el sueño puede empeorar todo.",
     "primer_paso": "Este mes calculás exactamente cuánto debés en total. Un número concreto."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 30,
     "titulo": "Ajustado pero con rumbo, eso cambia todo.",
     "resumen": "No llegar a fin de mes con deudas manejables es difícil pero solucionable.",
     "fortaleza": "Que las deudas sean manejables significa que todavía tenés control.",
     "riesgo": "Sin cambiar el patrón de gasto, el mes que viene va a ser igual.",
     "primer_paso": "Anotá los 3 gastos más grandes del mes y mirá cuál podés reducir un 10%."
    },
    "emprender": {
     "score": 28,
     "titulo": "El negocio puede ser tu salida, con orden.",
     "resumen": "Querés emprender y tenés deudas manejables. Puede funcionar si el negocio mejora el ingreso sin sumar riesgo.",
     "fortaleza": "Ver el emprendimiento como salida financiera es pensar como empresario.",
     "riesgo": "Un negocio nuevo suma gastos antes de generar ingresos.",
     "primer_paso": "Calculás cuánto necesitás para vivir un mes básico. Esa es tu red de seguridad mínima."
    },
    "tranquilidad": {
     "score": 32,
     "titulo": "La tranquilidad está más cerca de lo que creés.",
     "resumen": "Con deudas manejables y el objetivo de tranquilizarte, tenés una combinación que puede resolverse en 90 días.",
     "fortaleza": "Reconocer que querés tranquilidad antes que crecimiento es una decisión madura.",
     "riesgo": "La tranquilidad sin fondo de emergencia dura poco.",
     "primer_paso": "Calculás cuánto pagarías de más si cancelás la deuda más chica antes. Empezás por esa."
    },
    "libertad": {
     "score": 29,
     "titulo": "Libertad con base sólida, ese es el camino.",
     "resumen": "Soñás en grande con una situación difícil. La clave es construir la base sin abandonar el sueño.",
     "fortaleza": "Combinar ambición con consciencia de tu situación es exactamente lo que hace falta.",
     "riesgo": "Moverse hacia la libertad sin resolver lo urgente puede terminar en más deudas.",
     "primer_paso": "Este mes definís una meta financiera concreta para los próximos 3 meses."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 48,
     "titulo": "Sin deudas y con meta, vas bien.",
     "resumen": "No llegar a fin de mes pero estar libre de deudas es una situación especial. El problema es el gasto, no el pasado.",
     "fortaleza": "Vivir sin deudas cuando el dinero ajusta requiere disciplina real.",
     "riesgo": "Sin deudas pero sin ahorro, cualquier gasto grande obliga a endeudarse.",
     "primer_paso": "Calculás cuánto necesitás ahorrar por mes para la cuota inicial de una casa en 2 años."
    },
    "emprender": {
     "score": 50,
     "titulo": "Sin deudas y con visión, la base está.",
     "resumen": "Libre de deudas y con ganas de emprender es uno de los mejores puntos de partida posibles.",
     "fortaleza": "Emprender sin deudas significa que el negocio no nace con carga.",
     "riesgo": "Sin capital inicial, emprender puede requerir endeudarse.",
     "primer_paso": "Este mes anotás el costo total de arrancar tu negocio."
    },
    "tranquilidad": {
     "score": 52,
     "titulo": "La tranquilidad está más cerca de lo que creés.",
     "resumen": "Sin deudas y buscando tranquilidad, tu situación tiene una base sólida. Solo falta construir sobre ella.",
     "fortaleza": "Cero deudas es el activo más valioso que podés tener ahora.",
     "riesgo": "Sin ahorro de emergencia, la tranquilidad es frágil.",
     "primer_paso": "Este mes abrís un lugar separado y ponés aunque sea el 5% de tu ingreso."
    },
    "libertad": {
     "score": 51,
     "titulo": "Sin deudas y soñando en grande, perfecto.",
     "resumen": "La libertad financiera sin deudas de por medio es un camino más corto.",
     "fortaleza": "Cero deudas con metas grandes es la combinación ideal.",
     "riesgo": "La libertad financiera requiere ingresos crecientes o activos.",
     "primer_paso": "Este mes investigás una fuente de ingreso adicional sin inversión inicial."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 38,
     "titulo": "Casi limpio, y con una meta clara.",
     "resumen": "Llegás justo pero tenés solo una deuda pequeña y una meta concreta.",
     "fortaleza": "Una sola deuda pequeña cuando la situación es difícil es un logro real.",
     "riesgo": "Sin cancelar esa deuda chica pronto, puede crecer o distraerte.",
     "primer_paso": "Calculás cuándo podés cancelar esa deuda de una vez."
    },
    "emprender": {
     "score": 40,
     "titulo": "Un paso de empezar, literal.",
     "resumen": "Con una sola deuda pequeña y ganas de emprender, estás en un punto de arranque real.",
     "fortaleza": "Casi sin deudas queriendo emprender es una posición envidiable.",
     "riesgo": "Emprender con ingresos ajustados requiere retorno rápido.",
     "primer_paso": "Cancelás la deuda chica primero, aunque tarde un mes más."
    },
    "tranquilidad": {
     "score": 42,
     "titulo": "La tranquilidad está a un paso.",
     "resumen": "Casi sin deudas y buscando tranquilidad, tu situación es mejor de lo que parece.",
     "fortaleza": "Haber reducido tus deudas a una sola pequeña es disciplina real.",
     "riesgo": "Sin fondo de emergencia, la tranquilidad puede irse al primer problema.",
     "primer_paso": "Cuando canceles la deuda, ese mismo monto mensual va a emergencias."
    },
    "libertad": {
     "score": 39,
     "titulo": "Casi libre, y lo sabés.",
     "resumen": "Una deuda chica no te frena. Con orden, la libertad está más cerca que el promedio.",
     "fortaleza": "Soñar en grande con casi cero deudas es una combinación poderosa.",
     "riesgo": "Sin ingresos estables, la libertad financiera es difícil de mantener.",
     "primer_paso": "Este mes definís qué significa libertad financiera para vos en números concretos."
    }
   }
  },
  "ajustado": {
   "deudas_criticas": {
    "casa": {
     "score": 35,
     "titulo": "Ajustado con peso encima, pero hay salida.",
     "resumen": "Llegás pero las deudas te comen el margen. La buena noticia es que llegás.",
     "fortaleza": "Llegar a fin de mes con deudas encima requiere habilidad real.",
     "riesgo": "Sin margen, cualquier mes malo puede romper el equilibrio.",
     "primer_paso": "Listás todas tus deudas con el monto y la tasa. La más cara va primero."
    },
    "emprender": {
     "score": 33,
     "titulo": "El emprendimiento puede ser la salida, con plan.",
     "resumen": "Ajustado con deudas pero queriendo emprender. El camino es posible si el negocio genera flujo rápido.",
     "fortaleza": "Ver el emprendimiento como solución es pensar estratégicamente.",
     "riesgo": "Un negocio que no genera en 3 meses puede hundir una situación ya ajustada.",
     "primer_paso": "Pensás en un servicio que podés ofrecer este mes con lo que ya sabés hacer."
    },
    "tranquilidad": {
     "score": 36,
     "titulo": "La tranquilidad es posible, en 90 días.",
     "resumen": "Ajustado con deudas pero con el objetivo claro de tranquilizarte.",
     "fortaleza": "Priorizar la tranquilidad sobre el crecimiento cuando estás ajustado es inteligente.",
     "riesgo": "Sin atacar las deudas activamente, la tranquilidad se sigue alejando.",
     "primer_paso": "Llamás a uno de tus acreedores y pedís renegociar la cuota."
    },
    "libertad": {
     "score": 34,
     "titulo": "Libertad grande, base por construir.",
     "resumen": "Soñás con libertad financiera desde un punto ajustado con deudas. El sueño es válido, la base necesita trabajo.",
     "fortaleza": "Mantener la visión de libertad cuando la situación aprieta es lo que separa a los que progresan.",
     "riesgo": "Sin resolver lo urgente, la libertad puede tardar mucho más.",
     "primer_paso": "Este mes separás lo urgente de lo importante. Las deudas son urgentes."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 55,
     "titulo": "Ajustado y limpio, muy buen punto.",
     "resumen": "Llegás a fin de mes sin deudas. Eso es más de lo que tiene la mitad de la gente.",
     "fortaleza": "Vivir ajustado sin endeudarse requiere disciplina real.",
     "riesgo": "Sin ahorro activo, la casa propia puede sentirse siempre lejana.",
     "primer_paso": "Calculás cuánto necesitás para la cuota inicial y dividís entre 24 meses."
    },
    "emprender": {
     "score": 57,
     "titulo": "Base limpia para empezar algo propio.",
     "resumen": "Ajustado pero sin deudas y con visión de emprender. La combinación correcta.",
     "fortaleza": "Sin deudas tenés libertad de movimiento.",
     "riesgo": "Emprender con ingresos ajustados requiere ser lean desde el día uno.",
     "primer_paso": "Este mes validás tu idea con 5 personas reales."
    },
    "tranquilidad": {
     "score": 58,
     "titulo": "Tranquilidad al alcance, un fondo es todo.",
     "resumen": "Sin deudas y llegando a fin de mes, la tranquilidad depende de un solo paso.",
     "fortaleza": "Llegar sin deudas ya es tranquilidad parcial.",
     "riesgo": "Un mes de emergencias sin fondo puede obligarte a endeudarte.",
     "primer_paso": "Este mes empezás a guardar el 5% de tu ingreso en un lugar separado."
    },
    "libertad": {
     "score": 56,
     "titulo": "Sin deudas y soñando, la base está.",
     "resumen": "Ajustado pero limpio con metas de libertad. Estás construyendo sobre terreno firme.",
     "fortaleza": "La libertad financiera sin deudas es más alcanzable de lo que se cree.",
     "riesgo": "Los ingresos ajustados limitan la velocidad de crecimiento.",
     "primer_paso": "Este mes investigás una habilidad tuya que podría generar ingreso extra."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 44,
     "titulo": "Manejable y con meta concreta, bien.",
     "resumen": "Ajustado con deudas controladas y la meta de tener casa propia.",
     "fortaleza": "Tener deudas manejables mientras llegás a fin de mes muestra que sabés administrarte.",
     "riesgo": "Sin cancelar las deudas primero, ahorrar para la casa cuesta el doble.",
     "primer_paso": "Calculás en cuántos meses podés cancelar todas tus deudas."
    },
    "emprender": {
     "score": 42,
     "titulo": "Casi listo para arrancar, falta la base.",
     "resumen": "Ajustado con deudas manejables y ganas de emprender. Con un plan de 6 meses el escenario puede cambiar.",
     "fortaleza": "Querer emprender con las deudas bajo control muestra que entendés que necesitás una base.",
     "riesgo": "Emprender antes de cancelar las deudas divide tu energía.",
     "primer_paso": "Hacés una lista de todo lo que necesitarías para emprender y el costo de cada cosa."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "Tranquilidad en construcción, va bien.",
     "resumen": "Con deudas manejables y el objetivo de tranquilizarte, el camino es claro.",
     "fortaleza": "Priorizar la tranquilidad cuando tenés deudas es la decisión correcta.",
     "riesgo": "Sin un plan de pago activo, las deudas manejables pueden volverse problemáticas.",
     "primer_paso": "Este mes destinás un monto fijo extra a la deuda más pequeña."
    },
    "libertad": {
     "score": 43,
     "titulo": "Libertad con plan, es posible.",
     "resumen": "Ajustado, con deudas controladas y soñando con libertad.",
     "fortaleza": "Ver la libertad como meta mientras gestionás deudas muestra madurez financiera.",
     "riesgo": "La libertad financiera requiere primero estabilidad.",
     "primer_paso": "Este mes definís qué significa exactamente libertad financiera para vos."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 50,
     "titulo": "Casi listo para el gran paso.",
     "resumen": "Ajustado con una deuda chica y la meta de casa propia.",
     "fortaleza": "Reducir las deudas a una sola pequeña mientras llegás a fin de mes es un logro.",
     "riesgo": "Sin acelerar el ahorro después de cancelar la deuda, el objetivo puede dilatarse.",
     "primer_paso": "Calculás cuánto antes podés cancelar la deuda si le ponés un monto extra."
    },
    "emprender": {
     "score": 52,
     "titulo": "A un paso del arranque.",
     "resumen": "Una deuda chica y ganas de emprender. Cancelás eso primero y tenés el escenario ideal.",
     "fortaleza": "Casi sin deudas queriendo emprender, estás en la posición que muchos quisieran.",
     "riesgo": "La impaciencia de emprender antes de cerrar esa deuda puede complicar el arranque.",
     "primer_paso": "Ponés una fecha para cancelar la deuda y otra para arrancar el negocio."
    },
    "tranquilidad": {
     "score": 54,
     "titulo": "La tranquilidad está a la vuelta.",
     "resumen": "Con una deuda chica y buscando tranquilidad, estás muy cerca.",
     "fortaleza": "Haber reducido todo a una deuda pequeña es resultado de trabajo real.",
     "riesgo": "Celebrar antes de tener el fondo de emergencia puede dejarte expuesto.",
     "primer_paso": "Cuando canceles la deuda, ese mismo monto mensual pasa a emergencias."
    },
    "libertad": {
     "score": 51,
     "titulo": "Un paso de ser completamente libre.",
     "resumen": "Una deuda chica y la meta de libertad financiera. El escenario es muy bueno.",
     "fortaleza": "Ver la libertad como meta con casi cero deudas es exactamente el estado correcto.",
     "riesgo": "La libertad real requiere ingresos crecientes además de deudas cero.",
     "primer_paso": "Este mes investigás cómo aumentar tus ingresos aunque sea un 10%."
    }
   }
  },
  "estable": {
   "sin_deudas": {
    "casa": {
     "score": 68,
     "titulo": "Estable y limpio, el momento es ahora.",
     "resumen": "Cubrís gastos sin deudas y con meta de casa propia. Estás en el mejor punto para empezar a ahorrar.",
     "fortaleza": "La estabilidad sin deudas es la plataforma perfecta para construir patrimonio.",
     "riesgo": "Sin acelerar el ahorro ahora que la situación es favorable, el tiempo puede jugarte en contra.",
     "primer_paso": "Este mes abrís una cuenta exclusiva para la casa y hacés el primer depósito."
    },
    "emprender": {
     "score": 70,
     "titulo": "El momento ideal para arrancar.",
     "resumen": "Estable, sin deudas y queriendo emprender. Difícilmente vas a tener un escenario mejor.",
     "fortaleza": "Emprender desde la estabilidad y sin deudas multiplica las chances de éxito.",
     "riesgo": "La comodidad de la estabilidad puede frenar el primer paso.",
     "primer_paso": "Este mes definís la fecha de lanzamiento de tu negocio en el calendario."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "La tranquilidad ya es tuya, solo falta asegurarla.",
     "resumen": "Estable y sin deudas buscando tranquilidad. Estás muy cerca.",
     "fortaleza": "Alcanzar estabilidad sin deudas con consciencia de que querés tranquilidad es sabiduría financiera.",
     "riesgo": "La tranquilidad sin fondo de emergencia depende de que nada salga mal.",
     "primer_paso": "Este mes calculás 3 meses de tus gastos básicos. Esa es tu meta del fondo."
    },
    "libertad": {
     "score": 69,
     "titulo": "Estable hoy, libre mañana, el camino está.",
     "resumen": "Estabilidad sin deudas con metas de libertad. La base está construida.",
     "fortaleza": "Alcanzar estabilidad sin deudas ya es libertad parcial.",
     "riesgo": "La libertad financiera total requiere activos que generen ingresos.",
     "primer_paso": "Este mes investigás una inversión simple con bajo riesgo para empezar."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 58,
     "titulo": "Bien encaminado, con un ajuste final.",
     "resumen": "Estable con deudas manejables y meta de casa.",
     "fortaleza": "Manejar deudas mientras cubrís gastos es una habilidad concreta.",
     "riesgo": "Ahorrar para la casa mientras pagás deudas divide el esfuerzo.",
     "primer_paso": "Calculás en cuánto tiempo cancelás las deudas si las priorizás."
    },
    "emprender": {
     "score": 60,
     "titulo": "Estable con plan, casi listo.",
     "resumen": "Estabilidad con deudas manejables y visión de emprender.",
     "fortaleza": "Querer emprender desde la estabilidad con deudas bajo control es la posición correcta.",
     "riesgo": "Emprender mientras pagás deudas divide el capital disponible.",
     "primer_paso": "¿Cuánto antes emprendés si cancelás las deudas primero? Hacés ese cálculo."
    },
    "tranquilidad": {
     "score": 62,
     "titulo": "La tranquilidad está cerca, último paso.",
     "resumen": "Estable, con deudas manejables y buscando tranquilidad.",
     "fortaleza": "Buscar tranquilidad cuando la situación es estable es construir sobre lo que funciona.",
     "riesgo": "Las deudas manejables de hoy pueden volverse difíciles si la situación cambia.",
     "primer_paso": "Este mes acelerás el pago de la deuda más pequeña."
    },
    "libertad": {
     "score": 59,
     "titulo": "Estable y con visión, bien posicionado.",
     "resumen": "Estabilidad con deudas controladas y metas de libertad.",
     "fortaleza": "La libertad financiera desde la estabilidad es mucho más alcanzable que desde el caos.",
     "riesgo": "Las deudas frenan la acumulación de capital necesaria para la libertad.",
     "primer_paso": "Este mes definís en qué orden atacás las deudas."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 63,
     "titulo": "Muy cerca del siguiente nivel.",
     "resumen": "Estable, casi sin deudas y con meta de casa.",
     "fortaleza": "Llegar a una sola deuda pequeña desde la estabilidad es un recorrido exitoso.",
     "riesgo": "Sin cancelar esa deuda pronto, puede postergarse indefinidamente.",
     "primer_paso": "Calculás cuánto antes podés cancelar esa deuda con un extra."
    },
    "emprender": {
     "score": 65,
     "titulo": "Listo para el siguiente capítulo.",
     "resumen": "Estable, con deuda mínima y ganas de emprender.",
     "fortaleza": "Una sola deuda pequeña con estabilidad es el punto de partida perfecto.",
     "riesgo": "La impaciencia puede llevar a emprender antes de cerrar esa deuda.",
     "primer_paso": "Cerrás la deuda primero. Después definís la fecha de lanzamiento."
    },
    "tranquilidad": {
     "score": 66,
     "titulo": "La tranquilidad está a días de distancia.",
     "resumen": "Estable, casi sin deudas y buscando tranquilidad. Estás a semanas de conseguirla.",
     "fortaleza": "Haber llegado a este punto demuestra que podés ejecutar un plan.",
     "riesgo": "Relajarse antes de tener el fondo completo puede dejar una vulnerabilidad.",
     "primer_paso": "Cerrás la deuda chica y el mes siguiente arrancás el fondo de emergencia."
    },
    "libertad": {
     "score": 64,
     "titulo": "Un paso de ser completamente libre.",
     "resumen": "Estable, casi sin deudas y con metas de libertad.",
     "fortaleza": "Casi cero deudas con visión de libertad es el estado mental ganador.",
     "riesgo": "La libertad real requiere ingresos que crezcan además de deudas que desaparezcan.",
     "primer_paso": "Este mes investigás cómo invertir el monto que hoy pagás de deuda."
    }
   },
   "deudas_criticas": {
    "casa": {
     "score": 45,
     "titulo": "Estable pero con una carga que liberar.",
     "resumen": "Cubrís gastos pero las deudas pesan. La estabilidad es un punto de apoyo real.",
     "fortaleza": "Ser estable con deudas que asfixian es resistencia real.",
     "riesgo": "La estabilidad puede dar falsa tranquilidad mientras las deudas crecen solas.",
     "primer_paso": "Identificás la deuda con mayor interés y calculás cuánto te cuesta por mes no pagarla."
    },
    "emprender": {
     "score": 43,
     "titulo": "Estabilidad más deudas más sueño, hay orden.",
     "resumen": "Querés emprender desde la estabilidad pero con deudas pesadas. Primero las deudas.",
     "fortaleza": "Mantener estabilidad con deudas fuertes ya es un logro.",
     "riesgo": "Emprender con deudas que asfixian puede colapsar la estabilidad actual.",
     "primer_paso": "Calculás cuánto tiempo necesitás para dejar las deudas en manejables."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "La tranquilidad requiere atacar las deudas.",
     "resumen": "Estable pero con deudas que asfixian buscando tranquilidad. Hay que atacar las deudas.",
     "fortaleza": "Reconocer que las deudas son el obstáculo principal es el diagnóstico correcto.",
     "riesgo": "Ignorar las deudas esperando que mejoren solas solo aumenta la distancia.",
     "primer_paso": "Este mes llamás a tus acreedores y renegociás las condiciones."
    },
    "libertad": {
     "score": 44,
     "titulo": "La libertad pasa primero por las deudas.",
     "resumen": "Estable con deudas que pesan y soñando con libertad. El camino requiere orden claro.",
     "fortaleza": "Tener visión de libertad con deudas fuertes pero estabilidad muestra que no perdiste el norte.",
     "riesgo": "Sin atacar las deudas directamente, la libertad puede tardar décadas.",
     "primer_paso": "Este mes armás un plan de ataque de deudas: de la más cara a la más barata."
    }
   }
  },
  "creciendo": {
   "sin_deudas": {
    "casa": {
     "score": 82,
     "titulo": "Creciendo y limpio, el momento es ahora.",
     "resumen": "Ahorrás, no tenés deudas y querés casa propia. Estás en el mejor escenario posible.",
     "fortaleza": "Crecer financieramente sin deudas es el resultado de decisiones consistentes.",
     "riesgo": "Sin un plan específico para la casa, el ahorro puede irse a otras cosas.",
     "primer_paso": "Este mes abrís una cuenta exclusiva para la casa y calculás la fecha de compra."
    },
    "emprender": {
     "score": 85,
     "titulo": "Listo para el siguiente nivel.",
     "resumen": "Creciendo sin deudas y con ganas de emprender. Este es el escenario ideal.",
     "fortaleza": "Emprender desde el crecimiento y sin deudas multiplica las probabilidades de éxito.",
     "riesgo": "La sobreconfianza en un buen momento puede llevar a no planificar bien.",
     "primer_paso": "Este mes definís la fecha de lanzamiento, el producto mínimo y el primer cliente."
    },
    "tranquilidad": {
     "score": 84,
     "titulo": "Creciendo y en paz, el objetivo está cumplido.",
     "resumen": "Ahorrás, no tenés deudas y buscás tranquilidad. Probablemente ya la tenés.",
     "fortaleza": "Crecer sin deudas buscando tranquilidad es la combinación más sólida que existe.",
     "riesgo": "La tranquilidad real requiere un fondo de emergencia sólido.",
     "primer_paso": "Este mes verificás que tenés al menos 3 meses de gastos guardados."
    },
    "libertad": {
     "score": 83,
     "titulo": "En camino directo a la libertad financiera.",
     "resumen": "Creciendo, sin deudas y con meta de libertad. Estás exactamente donde tenés que estar.",
     "fortaleza": "La libertad financiera desde el crecimiento y sin deudas no es un sueño, es un plan.",
     "riesgo": "La libertad requiere ingresos pasivos o activos que trabajen por vos.",
     "primer_paso": "Este mes investigás la primera inversión concreta que podés hacer."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 68,
     "titulo": "Creciendo con deudas, casi perfecto.",
     "resumen": "Ahorrás con deudas manejables y meta de casa.",
     "fortaleza": "Crecer mientras gestionás deudas demuestra capacidad real de administración.",
     "riesgo": "Las deudas frenan la velocidad de acumulación para la casa.",
     "primer_paso": "Calculás si conviene más acelerar el pago de deudas o aumentar el ahorro."
    },
    "emprender": {
     "score": 70,
     "titulo": "Creciendo y listo para emprender, casi.",
     "resumen": "La combinación de crecimiento con deudas manejables y visión emprendedora es muy fuerte.",
     "fortaleza": "Emprender desde el crecimiento con deudas bajo control es un punto privilegiado.",
     "riesgo": "Las deudas consumen capital que podría ir al negocio.",
     "primer_paso": "Hacés el plan financiero del negocio incluyendo cómo afectan las deudas."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "Creciendo hacia la tranquilidad total.",
     "resumen": "Crecimiento con deudas controladas buscando tranquilidad.",
     "fortaleza": "Crecer mientras gestionás deudas y apuntás a la tranquilidad es ejecutar todo a la vez.",
     "riesgo": "La tranquilidad real llega cuando las deudas desaparecen.",
     "primer_paso": "Este mes calculás la fecha exacta en que quedás libre de deudas."
    },
    "libertad": {
     "score": 69,
     "titulo": "Creciendo hacia la libertad, muy bien posicionado.",
     "resumen": "Crecimiento con deudas manejables y visión de libertad.",
     "fortaleza": "Crecer financieramente mientras apuntás a la libertad total es la actitud correcta.",
     "riesgo": "Las deudas frenan la libertad aunque sean manejables.",
     "primer_paso": "Armás un calendario: fecha de cero deudas y fecha de primera inversión."
    }
   },
   "deudas_criticas": {
    "casa": {
     "score": 52,
     "titulo": "Creciendo a pesar de todo, respeto.",
     "resumen": "Ahorrás con deudas que asfixian. Eso muestra una fuerza real.",
     "fortaleza": "Crecer con deudas pesadas es algo que muy poca gente logra.",
     "riesgo": "Las deudas con altos intereses pueden crecer más rápido que tus ahorros.",
     "primer_paso": "Este mes comparás la tasa de tus deudas vs el rendimiento de tus ahorros."
    },
    "emprender": {
     "score": 50,
     "titulo": "Capacidad de crecer, ahora con orden.",
     "resumen": "Si crecés con deudas pesadas, imaginá lo que podés hacer sin ellas.",
     "fortaleza": "Crecer con deudas que asfixian demuestra capacidad empresarial concreta.",
     "riesgo": "Emprender con deudas fuertes puede desestabilizar hasta el crecimiento que ya lograste.",
     "primer_paso": "Calculás cuánto capital liberarías por mes si resolvieras las deudas."
    },
    "tranquilidad": {
     "score": 53,
     "titulo": "Crecés pero las deudas frenan la paz.",
     "resumen": "Crecimiento con deudas que asfixian buscando tranquilidad.",
     "fortaleza": "Buscar tranquilidad cuando crecés con deudas pesadas es sabiduría pura.",
     "riesgo": "Crecer e ignorar las deudas pesadas es como correr con una mochila llena.",
     "primer_paso": "Destinás toda la capacidad de ahorro extra a atacar la deuda con mayor tasa."
    },
    "libertad": {
     "score": 51,
     "titulo": "Potencial de libertad, primero orden.",
     "resumen": "Crecés con deudas fuertes y visión de libertad. El potencial es enorme.",
     "fortaleza": "Crecer con deudas pesadas y visión de libertad demuestra resiliencia y ambición.",
     "riesgo": "La libertad con deudas de altos intereses requiere primero vencer esas deudas.",
     "primer_paso": "Armás un plan de ataque de deudas de 6 meses."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 74,
     "titulo": "A un cierre de estar en el nivel ideal.",
     "resumen": "Creciendo, con deuda mínima y meta de casa.",
     "fortaleza": "Crecer con solo una deuda chica es resultado de trabajo muy bien hecho.",
     "riesgo": "Cuanto antes cierres esa deuda, antes el 100% va a la casa.",
     "primer_paso": "Calculás si conviene cancelar la deuda de una vez o seguir las cuotas."
    },
    "emprender": {
     "score": 76,
     "titulo": "Casi en el punto ideal para arrancar.",
     "resumen": "Creciendo con deuda mínima y ganas de emprender.",
     "fortaleza": "Una sola deuda pequeña con crecimiento y visión emprendedora es la combinación ganadora.",
     "riesgo": "La impaciencia puede hacer que pases por alto esa deuda.",
     "primer_paso": "Ponés una fecha para cancelar la deuda y otra para arrancar el negocio."
    },
    "tranquilidad": {
     "score": 77,
     "titulo": "La tranquilidad ya es casi tuya.",
     "resumen": "Creciendo con una deuda mínima buscando tranquilidad.",
     "fortaleza": "Haber llegado a este punto demuestra que ejecutás bien los planes.",
     "riesgo": "Relajarse antes de cerrar esa deuda chica y tener el fondo completo sería el único error.",
     "primer_paso": "Este mes cerrás la deuda si podés, y el mes siguiente arrancás el fondo."
    },
    "libertad": {
     "score": 75,
     "titulo": "Un paso de la libertad financiera total.",
     "resumen": "Creciendo, casi sin deudas y con meta de libertad.",
     "fortaleza": "Casi cero deudas con visión de libertad es exactamente el estado mental ganador.",
     "riesgo": "El único riesgo es no capitalizar este momento con una inversión concreta.",
     "primer_paso": "Este mes investigás la primera inversión en un activo que podés hacer ahora."
    }
   }
  }
 },
 "pt": {
  "hendy_total": {
   "deudas_criticas": {
    "casa": {
     "score": 18,
     "titulo": "No ponto mais difícil, mas não é o fim.",
     "resumen": "Sua situação é pesada e você sabe disso. As dívidas sufocam e chegar ao fim do mês parece impossível. Mas o fato de você estar aqui buscando respostas já diz muito sobre quem você é.",
     "fortaleza": "Você enfrenta sua realidade sem fugir dela. Essa honestidade brutal é o primeiro ingrediente para mudar de verdade.",
     "riesgo": "Com dívidas que sufocam e sem chegar ao fim do mês, qualquer imprevisto pode piorar tudo. A urgência é real.",
     "primer_paso": "Este mês anota no papel todas as suas dívidas com o valor exato. Só vê-las juntas já é o primeiro passo."
    },
    "emprender": {
     "score": 22,
     "titulo": "Sonho grande, momento difícil, é possível.",
     "resumen": "Você quer empreender mas as dívidas e a situação atual travam tudo. Não é impossível, mas precisa de um plano que comece de onde você está agora.",
     "fortaleza": "Ter o sonho de empreender no momento mais difícil diz que você tem visão. Isso não é para qualquer um.",
     "riesgo": "Empreender sem estabilidade básica pode somar mais pressão. Primeiro a base, depois o voo.",
     "primer_paso": "Anota uma única ideia de negócio simples que pode começar com menos de R$200. Só uma."
    },
    "tranquilidad": {
     "score": 20,
     "titulo": "Você quer paz, e é possível consegui-la.",
     "resumen": "Sua meta mais urgente é sair das dívidas e ter tranquilidade. É a meta mais honesta e poderosa que você pode ter agora.",
     "fortaleza": "Saber que o que você mais quer é tranquilidade te coloca no caminho certo. Não é resignação, é sabedoria.",
     "riesgo": "Sem um plano concreto de pagamento, as dívidas crescem sozinhas e a tranquilidade se afasta.",
     "primer_paso": "Este mes fala com um dos seus credores e pede um plano de pagamento. Muitos preferem receber menos a não receber nada."
    },
    "libertad": {
     "score": 19,
     "titulo": "A liberdade começa por organizar o interior.",
     "resumen": "Você sonha em crescer mas as dívidas são o primeiro obstáculo real. A liberdade financeira começa de dentro para fora.",
     "fortaleza": "Ter metas grandes no pior momento significa que você não desistiu. Isso tem muito valor.",
     "riesgo": "Ignorar a situação atual para focar só no grande sonho pode fazer tudo piorar.",
     "primer_paso": "Este mês calcula exatamente quanto você deve no total. Um número concreto, não uma sensação."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 30,
     "titulo": "Apertado mas com rumo, isso muda tudo.",
     "resumen": "Não chegar ao fim do mês com dívidas administráveis é uma combinação difícil mas resolvível. O problema não é sua renda, é como ela está distribuída.",
     "fortaleza": "Que as dívidas sejam administráveis significa que você ainda tem controle. Não perdeu.",
     "riesgo": "Sem mudar o padrão de gasto, o próximo mês vai ser igual. O ciclo se quebra com um plano, não com esperança.",
     "primer_paso": "Anota os 3 maiores gastos do seu mês. Vê qual pode reduzir pelo menos 10% este mês."
    },
    "emprender": {
     "score": 28,
     "titulo": "O negócio pode ser sua saída, com ordem.",
     "resumen": "Você quer empreender e tem dívidas administráveis. A combinação pode funcionar se o negócio ajudar a aumentar a renda sem somar risco.",
     "fortaleza": "Ver o empreendimento como saída financeira é pensar como empresário. Isso é uma vantagem real.",
     "riesgo": "Um negócio novo soma gastos antes de gerar receita. Você precisa de um colchão mínimo antes de começar.",
     "primer_paso": "Calcula quanto precisa para viver um mês básico. Esse número é sua rede de segurança mínima antes de empreender."
    },
    "tranquilidad": {
     "score": 32,
     "titulo": "A tranquilidade está mais perto do que você pensa.",
     "resumen": "Com dívidas administráveis e o objetivo de se tranquilizar, sua situação tem uma combinação que pode se resolver em 90 dias com um plano.",
     "fortaleza": "Reconhecer que quer tranquilidade antes que crescimento é uma decisão madura e estratégica.",
     "riesgo": "A tranquilidade sem um fundo de emergência dura pouco. O próximo imprevisto pode desestabilizar tudo.",
     "primer_paso": "Calcula quanto pagaria a mais se quitasse uma dívida pequena antes do prazo. Começa pela menor."
    },
    "libertad": {
     "score": 29,
     "titulo": "Liberdade com base sólida, esse é o caminho.",
     "resumen": "Você sonha em grande com uma situação difícil. A chave é construir a base sem abandonar o sonho.",
     "fortaleza": "Combinar ambição com consciência da sua situação atual é exatamente o que é necessário para avançar.",
     "riesgo": "Mover-se em direção à liberdade sem resolver o urgente pode acabar em mais dívidas e menos liberdade.",
     "primer_paso": "Este mês define uma meta financeira concreta para os próximos 3 meses. Um número, uma data."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 38,
     "titulo": "Quase limpo, e com uma meta clara.",
     "resumen": "Você chega apertado mas tem só uma dívida pequena e uma meta concreta. Está mais perto do que sente.",
     "fortaleza": "Ter uma única dívida pequena numa situação difícil é uma conquista real. Muita gente não chega aqui.",
     "riesgo": "Sem quitar essa dívida logo, pode se postergar e roubar margem para poupar para a casa.",
     "primer_paso": "Calcula quando pode quitar essa dívida de uma vez se colocar um valor extra este mês."
    },
    "emprender": {
     "score": 40,
     "titulo": "Um passo para começar, literalmente.",
     "resumen": "Com uma única dívida pequena e vontade de empreender, você está num ponto de partida real.",
     "fortaleza": "Quase sem dívidas querendo empreender, você está na posição que muitos empreendedores gostariam de estar.",
     "riesgo": "A impaciência pode levar a empreender antes de fechar essa dívida. Esse mês de espera vale a pena.",
     "primer_paso": "Coloca uma data concreta para quitar a dívida e outra para começar o negócio. As duas no papel."
    },
    "tranquilidad": {
     "score": 42,
     "titulo": "A tranquilidade está a um passo.",
     "resumen": "Quase sem dívidas e buscando tranquilidade. Você está muito perto, um par de meses de disciplina e chega lá.",
     "fortaleza": "Ter reduzido tudo a uma dívida pequena é resultado de trabalho real. Não aconteceu sozinho.",
     "riesgo": "Comemorar antes de ter o fundo de emergência completo pode te deixar vulnerável ao primeiro imprevisto.",
     "primer_paso": "Quando quitar a dívida, esse mesmo valor mensal vai automaticamente para o fundo de emergências."
    },
    "libertad": {
     "score": 39,
     "titulo": "Quase livre, e você sabe disso.",
     "resumen": "Uma dívida pequena não te frena. Com ordem e clareza, a liberdade está mais perto que a média das pessoas.",
     "fortaleza": "Sonhar grande com quase zero dívidas é uma combinação poderosa. Você está construindo sobre base real.",
     "riesgo": "Sem renda crescente, a liberdade financeira é difícil de manter mesmo sem dívidas.",
     "primer_paso": "Este mês define exatamente o que significa liberdade financeira para você em números concretos."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 48,
     "titulo": "Sem dívidas e com meta, você vai bem.",
     "resumen": "Não chegar ao fim do mês mas estar livre de dívidas é uma situação especial. O problema é o gasto, não o passado.",
     "fortaleza": "Viver sem dívidas quando o dinheiro aperta requer disciplina real. Isso já diz muito sobre você.",
     "riesgo": "Sem dívidas mas sem poupança, qualquer gasto grande obriga a se endividar novamente.",
     "primer_paso": "Calcula quanto precisa poupar por mês para a entrada de uma casa em 2 anos. Um número real."
    },
    "emprender": {
     "score": 50,
     "titulo": "Sem dívidas e com visão, a base está.",
     "resumen": "Livre de dívidas e com vontade de empreender é um dos melhores pontos de partida possíveis.",
     "fortaleza": "Empreender sem dívidas significa que o negócio não nasce com peso. A liberdade de movimento é real.",
     "riesgo": "Sem capital inicial, empreender pode exigir se endividar. Planeja isso antes de começar.",
     "primer_paso": "Este mes anota o custo total de começar seu negócio. Cada item, com valor exato."
    },
    "tranquilidad": {
     "score": 52,
     "titulo": "Sem dívidas e buscando paz, a base está.",
     "resumen": "Sem dívidas e buscando tranquilidade, sua situação tem uma base sólida. Só falta construir sobre ela.",
     "fortaleza": "Zero dívidas é o ativo mais valioso que você pode ter agora. Está no ponto certo.",
     "riesgo": "Sem poupança de emergência, a tranquilidade é frágil. O próximo imprevisto pode desfazer tudo.",
     "primer_paso": "Este mês abre um lugar separado e coloca pelo menos 5% da sua renda. Mesmo que seja pouco."
    },
    "libertad": {
     "score": 51,
     "titulo": "Sem dívidas e sonhando grande, perfeito.",
     "resumen": "A liberdade financeira sem dívidas de base é um caminho mais curto. Você está no ponto de partida correto.",
     "fortaleza": "Zero dívidas com metas grandes é a combinação ideal para construir algo real e duradouro.",
     "riesgo": "A liberdade financeira requer rendas crescentes ou ativos. A estabilidade sozinha não basta.",
     "primer_paso": "Este mês pesquisa uma fonte de renda adicional pequena que pode começar sem investimento."
    }
   }
  },
  "ajustado": {
   "deudas_criticas": {
    "casa": {
     "score": 35,
     "titulo": "Apertado com peso por cima, mas há saída.",
     "resumen": "Você chega ao fim do mês mas as dívidas comem a margem. A boa notícia é que você chega.",
     "fortaleza": "Chegar ao fim do mês com dívidas que sufocam requer uma habilidade financeira real.",
     "riesgo": "Com dívidas fortes e sem margem, qualquer mês ruim pode romper o equilíbrio. O risco é real.",
     "primer_paso": "Lista todas as suas dívidas com o valor e a taxa. A mais cara em juros vai primeiro."
    },
    "emprender": {
     "score": 33,
     "titulo": "O empreendimento pode ser sua saída, com plano.",
     "resumen": "Apertado com dívidas mas querendo empreender. O caminho é possível se o negócio gerar fluxo rápido.",
     "fortaleza": "Ver o empreendimento como solução e não só como sonho é pensar estrategicamente. Isso é raro.",
     "riesgo": "Um negócio que não gera renda nos primeiros 3 meses pode afundar uma situação já apertada.",
     "primer_paso": "Pensa num serviço que pode oferecer este mes com o que já sabe fazer. Sem investimento."
    },
    "tranquilidad": {
     "score": 36,
     "titulo": "A tranquilidade é possível, em 90 dias.",
     "resumen": "Apertado com dívidas mas com o objetivo claro de se tranquilizar. Um plano de 90 dias pode mudar tudo.",
     "fortaleza": "Priorizar a tranquilidade sobre o crescimento quando está apertado é uma decisão inteligente.",
     "riesgo": "Sem atacar as dívidas ativamente, a tranquilidade vai continuar se afastando.",
     "primer_paso": "Liga para um dos seus credores e pede para renegociar a parcela. Agora, não depois."
    },
    "libertad": {
     "score": 34,
     "titulo": "Liberdade grande, base para construir.",
     "resumen": "Você sonha com liberdade financeira estando apertado com dívidas. O sonho é válido, a base precisa de trabalho.",
     "fortaleza": "Manter a visão de liberdade quando a situação aperta é o que separa quem progride de quem não.",
     "riesgo": "Sem resolver o urgente primeiro, a liberdade pode demorar muito mais do que o necessário.",
     "primer_paso": "Este mês separa o urgente do importante. As dívidas são urgentes. A liberdade é importante."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 44,
     "titulo": "Administrável e com meta concreta, bem.",
     "resumen": "Apertado com dívidas controladas e a meta de ter casa própria. O caminho existe e não é tão longo.",
     "fortaleza": "Ter as dívidas administráveis enquanto chega ao fim do mês mostra que você sabe se organizar.",
     "riesgo": "Sem quitar as dívidas primeiro, poupar para a casa vai custar o dobro do tempo.",
     "primer_paso": "Calcula em quantos meses pode quitar todas as dívidas. Esse prazo é sua primeira meta."
    },
    "emprender": {
     "score": 42,
     "titulo": "Quase pronto para começar, falta a base.",
     "resumen": "Apertado com dívidas administráveis e vontade de empreender. Com um plano de 6 meses o cenário pode mudar.",
     "fortaleza": "Querer empreender com as dívidas sob controle mostra que você entende que precisa de uma base.",
     "riesgo": "Empreender antes de quitar as dívidas divide sua energia e seu capital. Primeiro a ordem.",
     "primer_paso": "Faz uma lista de tudo que precisaria para empreender e o custo de cada coisa."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "Tranquilidade em construção, vai bem.",
     "resumen": "Com dívidas administráveis e o objetivo de se tranquilizar, o caminho é claro. Só precisa executar.",
     "fortaleza": "Priorizar a tranquilidade antes do crescimento quando você tem dívidas é a decisão correta.",
     "riesgo": "Sem um plano de pagamento ativo, as dívidas administráveis podem se tornar problemáticas.",
     "primer_paso": "Este mes destina um valor fixo extra à menor dívida para quitá-la antes do prazo."
    },
    "libertad": {
     "score": 43,
     "titulo": "Liberdade com plano, é possível.",
     "resumen": "Apertado, com dívidas controladas e sonhando com liberdade. O caminho existe se for construído com ordem.",
     "fortaleza": "Ver a liberdade como meta enquanto gerencia dívidas mostra maturidade financeira real.",
     "riesgo": "A liberdade financeira requer primeiro estabilidade. Sem ela, o sonho se afasta em vez de se aproximar.",
     "primer_paso": "Este mês define o que significa exatamente liberdade financeira para você. Um número concreto."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 50,
     "titulo": "Quase pronto para o grande passo.",
     "resumen": "Apertado com uma dívida pequena e a meta de casa própria. Quite essa dívida e começa a poupar com força.",
     "fortaleza": "Reduzir as dívidas a uma única pequena enquanto chega ao fim do mês é uma conquista real.",
     "riesgo": "Sem quitar essa dívida logo, pode se postergar indefinidamente e atrasar anos a poupança.",
     "primer_paso": "Calcula quanto antes pode quitar a dívida pequena se colocar um extra este mês."
    },
    "emprender": {
     "score": 52,
     "titulo": "A um passo do início.",
     "resumen": "Uma dívida pequena e vontade de empreender. Quite isso primeiro e você tem o cenário ideal para começar.",
     "fortaleza": "Quase sem dívidas querendo empreender, você está na posição que muitos empreendedores gostariam.",
     "riesgo": "A impaciência pode levar a empreender antes de fechar essa dívida. Não faça isso.",
     "primer_paso": "Coloca uma data concreta para quitar a dívida e outra para lançar o negócio."
    },
    "tranquilidad": {
     "score": 54,
     "titulo": "A tranquilidade está na esquina.",
     "resumen": "Com uma dívida pequena buscando tranquilidade, você está muito perto. Um par de meses de disciplina e chega lá.",
     "fortaleza": "Ter reduzido tudo a uma dívida pequena é resultado de trabalho real. Não acontece por acaso.",
     "riesgo": "Comemorar antes de ter o fundo de emergência pode te deixar exposto ao primeiro imprevisto.",
     "primer_paso": "Quando quitar a dívida, esse mesmo valor mensal vai automaticamente para emergências."
    },
    "libertad": {
     "score": 51,
     "titulo": "Um passo de ser completamente livre.",
     "resumen": "Uma dívida pequena e a meta de liberdade financeira. O cenário é muito bom. Só falta executar.",
     "fortaleza": "Ver a liberdade como meta com quase zero dívidas é exatamente o estado mental correto.",
     "riesgo": "A liberdade financeira real requer renda crescente além de dívidas zero. Os dois ao mesmo tempo.",
     "primer_paso": "Este mês pesquisa como aumentar sua renda atual pelo menos 10% nos próximos 3 meses."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 55,
     "titulo": "Apertado e limpo, muito bom ponto.",
     "resumen": "Você chega ao fim do mês sem dívidas. Isso é mais do que metade das pessoas tem. Agora é otimizar.",
     "fortaleza": "Viver apertado sem se endividar requer disciplina real. Muita gente não consegue fazer isso.",
     "riesgo": "Sem poupança ativa, a casa própria pode parecer sempre distante. O tempo joga contra você.",
     "primer_paso": "Este mês calcula quanto precisa poupar por mês para a entrada de uma casa em 2 anos."
    },
    "emprender": {
     "score": 57,
     "titulo": "Base limpa para começar algo próprio.",
     "resumen": "Apertado mas sem dívidas e com visão de empreender. A combinação certa para começar algo real.",
     "fortaleza": "Sem dívidas você tem liberdade de movimento. Pode assumir um risco calculado sem que tudo desabe.",
     "riesgo": "Empreender com renda apertada requer que o negócio gere retorno rápido. Precisa de clareza nisso.",
     "primer_paso": "Este mes valida sua ideia de negócio com 5 pessoas reais. Se 3 pagariam por ela, você tem algo."
    },
    "tranquilidad": {
     "score": 58,
     "titulo": "Tranquilidade ao alcance, um fundo é tudo.",
     "resumen": "Sem dívidas e chegando ao fim do mês, a tranquilidade que você busca depende de um único passo.",
     "fortaleza": "Chegar sem dívidas já é tranquilidade parcial. Você está no meio do caminho sem saber.",
     "riesgo": "Um mês de emergências sem fundo pode te obrigar a se endividar e voltar ao ponto de partida.",
     "primer_paso": "Este mes começa a guardar 5% da sua renda em um lugar separado. Mesmo que seja pouco."
    },
    "libertad": {
     "score": 56,
     "titulo": "Sem dívidas e sonhando, a base está.",
     "resumen": "Apertado mas limpo com metas de liberdade. Você está construindo em terreno firme.",
     "fortaleza": "A liberdade financeira sem dívidas de base é mais alcançável do que a maioria acredita.",
     "riesgo": "A renda apertada limita a velocidade de crescimento. Precisa pensar em como aumentá-la.",
     "primer_paso": "Este mês pesquisa uma fonte de renda adicional pequena que pode começar sem investimento."
    }
   }
  },
  "estable": {
   "deudas_criticas": {
    "casa": {
     "score": 45,
     "titulo": "Estável mas com uma carga para liberar.",
     "resumen": "Você cobre os gastos mas as dívidas pesam. A estabilidade é um ponto de apoio real.",
     "fortaleza": "Ser estável com dívidas que sufocam é resistência real. Isso demonstra capacidade.",
     "riesgo": "A estabilidade pode dar falsa tranquilidade enquanto as dívidas com juros crescem sozinhas.",
     "primer_paso": "Este mês identifica a dívida com maior taxa de juros e calcula quanto te custa por mês não pagá-la."
    },
    "emprender": {
     "score": 43,
     "titulo": "Estabilidade mais dívidas mais sonho, há ordem.",
     "resumen": "Você quer empreender a partir da estabilidade mas com dívidas pesadas. Primeiro as dívidas.",
     "fortaleza": "Manter estabilidade com dívidas fortes já é uma conquista. Não é pouca coisa.",
     "riesgo": "Empreender com dívidas que sufocam pode colapsar até a estabilidade atual que você conquistou.",
     "primer_paso": "Calcula quanto tempo precisa para deixar as dívidas em administráveis. Esse é seu primeiro prazo."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "A tranquilidade requer atacar as dívidas.",
     "resumen": "Estável mas com dívidas que sufocam buscando tranquilidade. A única forma de consegui-la é atacar as dívidas diretamente.",
     "fortaleza": "Reconhecer que as dívidas são o obstáculo principal para sua tranquilidade é o diagnóstico correto.",
     "riesgo": "Ignorar as dívidas esperando que melhorem sozinhas só aumenta a distância da tranquilidade.",
     "primer_paso": "Este mês liga para seus credores e renegocia as condições. Proativo, não reativo."
    },
    "libertad": {
     "score": 44,
     "titulo": "A liberdade passa primeiro pelas dívidas.",
     "resumen": "Estável com dívidas que pesam e sonhando com liberdade. O caminho existe mas requer ordem clara.",
     "fortaleza": "Ter visão de liberdade com dívidas fortes mas estabilidade mostra que não perdeu o norte.",
     "riesgo": "Sem atacar as dívidas diretamente, a liberdade financeira pode demorar décadas.",
     "primer_paso": "Este mês monta um plano de ataque de dívidas: da mais cara à mais barata em juros."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 58,
     "titulo": "Bem encaminhado, com um ajuste final.",
     "resumen": "Estável com dívidas administráveis e meta de casa. Quite as dívidas e a poupança para a casa se torna real.",
     "fortaleza": "Gerenciar dívidas enquanto cobre os gastos e mantém estabilidade é uma habilidade financeira concreta.",
     "riesgo": "Poupar para a casa enquanto paga dívidas divide o esforço. É mais eficiente atacar as dívidas primeiro.",
     "primer_paso": "Calcula em quanto tempo quita todas as dívidas se as priorizar sobre a poupança para a casa."
    },
    "emprender": {
     "score": 60,
     "titulo": "Estável com plano, quase pronto.",
     "resumen": "Estabilidade com dívidas administráveis e visão de empreender. Quite as dívidas e você tem o cenário ideal.",
     "fortaleza": "Querer empreender a partir da estabilidade e com as dívidas sob controle é a posição correta.",
     "riesgo": "Empreender enquanto paga dívidas divide o capital disponível. Um dos dois vai sofrer.",
     "primer_paso": "Este mês faz o cálculo: quanto antes você empreende se quitar as dívidas primeiro versus agora?"
    },
    "tranquilidad": {
     "score": 62,
     "titulo": "A tranquilidade está perto, último passo.",
     "resumen": "Estável, com dívidas administráveis e buscando tranquilidade. Um plano de 6 meses pode mudar tudo.",
     "fortaleza": "Buscar tranquilidade quando a situação já é estável é construir sobre o que funciona.",
     "riesgo": "As dívidas administráveis de hoje podem se tornar difíceis se a situação mudar. Precisa fechá-las.",
     "primer_paso": "Este mes acelera o pagamento da menor dívida. Quitá-la dá um impulso psicológico enorme."
    },
    "libertad": {
     "score": 59,
     "titulo": "Estável e com visão, bem posicionado.",
     "resumen": "Estabilidade com dívidas controladas e metas de liberdade. O mapa está claro e o caminho também.",
     "fortaleza": "A liberdade financeira a partir da estabilidade é muito mais alcançável do que a partir do caos.",
     "riesgo": "As dívidas, embora administráveis, freiam o acúmulo de capital necessário para a liberdade.",
     "primer_paso": "Este mês define em que ordem ataca as dívidas e quando vai ficar livre delas."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 63,
     "titulo": "Muito perto do próximo nível.",
     "resumen": "Estável, quase sem dívidas e com meta de casa. Quite a dívida pequena e começa a poupar com toda a força.",
     "fortaleza": "Chegar a uma única dívida pequena a partir da estabilidade é um percurso bem-sucedido.",
     "riesgo": "Sem quitar essa dívida pequena logo, pode se postergar e roubar margem para a poupança.",
     "primer_paso": "Este mês calcula quanto antes pode quitar essa dívida se colocar um extra este mês."
    },
    "emprender": {
     "score": 65,
     "titulo": "Pronto para o próximo capítulo.",
     "resumen": "Estável, com dívida mínima e vontade de empreender. Você está a um passo do cenário ideal para começar.",
     "fortaleza": "Uma única dívida pequena com estabilidade financeira é o ponto de partida perfeito para empreender.",
     "riesgo": "A impaciência pode levar a empreender antes de fechar essa dívida. Esse mês de espera vale a pena.",
     "primer_paso": "Quite a dívida pequena primeiro. Depois disso define a data de lançamento."
    },
    "tranquilidad": {
     "score": 66,
     "titulo": "A tranquilidade está a dias de distância.",
     "resumen": "Estável, quase sem dívidas e buscando tranquilidade. Literalmente você está a semanas de consegui-la.",
     "fortaleza": "Ter chegado a este ponto demonstra que você executa bem os planos quando decide.",
     "riesgo": "Relaxar antes de ter o fundo de emergência completo pode deixar uma vulnerabilidade oculta.",
     "primer_paso": "Quite a dívida pequena e no mês seguinte começa o fundo de emergência com o mesmo valor."
    },
    "libertad": {
     "score": 64,
     "titulo": "Um passo de ser completamente livre.",
     "resumen": "Estável, quase sem dívidas e com metas de liberdade. O cenário é excelente. Só falta o último passo.",
     "fortaleza": "Chegar a quase zero dívidas com visão de liberdade financeira é exatamente o estado mental vencedor.",
     "riesgo": "A liberdade real requer renda que cresça além de dívidas que desapareçam.",
     "primer_paso": "Este mês pesquisa como investir o valor que hoje paga de dívida uma vez que a fechar."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 68,
     "titulo": "Estável e limpo, o momento é agora.",
     "resumen": "Você cobre os gastos sem dívidas e com meta de casa própria. Você está no melhor ponto para poupar.",
     "fortaleza": "A estabilidade sem dívidas é a plataforma perfeita para construir patrimônio. Poucos chegam aqui.",
     "riesgo": "Sem acelerar a poupança agora que a situação é favorável, o tempo pode jogar contra você.",
     "primer_paso": "Este mês abre uma conta exclusiva para a casa e faz o primeiro depósito, mesmo que simbólico."
    },
    "emprender": {
     "score": 70,
     "titulo": "O momento ideal para começar.",
     "resumen": "Estável, sem dívidas e querendo empreender. Dificilmente você vai ter um cenário melhor que este.",
     "fortaleza": "Empreender a partir da estabilidade e sem dívidas multiplica as chances de sucesso. É a combinação vencedora.",
     "riesgo": "O conforto da estabilidade pode frear o primeiro passo. Não deixe o possível esperar o perfeito.",
     "primer_paso": "Este mês define a data de lançamento do seu negócio. Uma data real no calendário."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "A tranquilidade já é sua, só falta garantir.",
     "resumen": "Estável e sem dívidas buscando tranquilidade. Você está muito perto, só falta o fundo de emergência.",
     "fortaleza": "Alcançar estabilidade sem dívidas com consciência de que quer tranquilidade é sabedoria financeira real.",
     "riesgo": "A tranquilidade sem fundo de emergência depende de que nada dê errado. E algo sempre dá.",
     "primer_paso": "Este mês calcula 3 meses dos seus gastos básicos. Esse número é sua meta do fundo de emergência."
    },
    "libertad": {
     "score": 69,
     "titulo": "Estável hoje, livre amanhã, o caminho existe.",
     "resumen": "Estabilidade sem dívidas com metas de liberdade. A base está construída. Agora é acelerar.",
     "fortaleza": "Alcançar estabilidade sem dívidas já é liberdade parcial. Você está construindo em terreno sólido.",
     "riesgo": "A liberdade financeira total requer ativos que gerem renda. A estabilidade sozinha não basta.",
     "primer_paso": "Este mês pesquisa um investimento simples com baixo risco disponível para começar."
    }
   }
  },
  "creciendo": {
   "deudas_criticas": {
    "casa": {
     "score": 52,
     "titulo": "Crescendo apesar de tudo, respeito.",
     "resumen": "Você poupa e investe com dívidas que sufocam. Isso mostra uma força real e pouco comum.",
     "fortaleza": "Crescer financeiramente com dívidas pesadas por cima é algo que muito pouca gente consegue fazer.",
     "riesgo": "As dívidas com altos juros podem crescer mais rápido do que suas poupanças. Precisa olhar os números.",
     "primer_paso": "Este mês compara a taxa das suas dívidas versus o rendimento das suas poupanças. O resultado diz o que atacar primeiro."
    },
    "emprender": {
     "score": 50,
     "titulo": "Capacidade de crescer, agora com ordem.",
     "resumen": "Se você cresce com dívidas pesadas, imagine o que pode fazer sem elas. O potencial é real e enorme.",
     "fortaleza": "Crescer financeiramente com dívidas que sufocam demonstra uma capacidade empresarial concreta.",
     "riesgo": "Empreender com dívidas fortes pode desestabilizar até o crescimento que você já conquistou.",
     "primer_paso": "Este mês calcula quanto capital liberaria por mês se resolvesse as dívidas. Esse número define sua prioridade."
    },
    "tranquilidad": {
     "score": 53,
     "titulo": "Você cresce mas as dívidas freiam a paz.",
     "resumen": "Crescimento financeiro com dívidas que sufocam buscando tranquilidade. A solução é focar nas dívidas.",
     "fortaleza": "Buscar tranquilidade quando você cresce financeiramente mas tem dívidas pesadas é sabedoria pura.",
     "riesgo": "Crescer e ignorar as dívidas pesadas é como correr com uma mochila cheia. Cedo ou tarde pesa.",
     "primer_paso": "Este mes destina toda a capacidade de poupança extra a atacar a dívida com maior taxa de juros."
    },
    "libertad": {
     "score": 51,
     "titulo": "Potencial de liberdade, primeiro ordem.",
     "resumen": "Você cresce financeiramente com dívidas fortes e visão de liberdade. O potencial é enorme, a ordem é fundamental.",
     "fortaleza": "Crescer com dívidas pesadas e visão de liberdade financeira demonstra resiliência e ambição. Poderoso.",
     "riesgo": "A liberdade financeira com dívidas de altos juros requer primeiro vencer essas dívidas. São o inimigo número um.",
     "primer_paso": "Este mês monta um plano de ataque de dívidas de 6 meses. Com data de início e data de dívida zero."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 68,
     "titulo": "Crescendo com dívidas, quase perfeito.",
     "resumen": "Você poupa e investe com dívidas administráveis e meta de casa. Quitando as dívidas, o cenário fica excelente.",
     "fortaleza": "Crescer financeiramente enquanto gerencia dívidas demonstra uma capacidade real de administração.",
     "riesgo": "As dívidas, embora administráveis, freiam a velocidade de acumulação para a casa própria.",
     "primer_paso": "Calcula se é melhor acelerar o pagamento das dívidas ou aumentar a poupança para a casa. Faz os números."
    },
    "emprender": {
     "score": 70,
     "titulo": "Crescendo e pronto para empreender, quase.",
     "resumen": "A combinação de crescimento com dívidas administráveis e visão empreendedora é muito forte. Um ajuste e pronto.",
     "fortaleza": "Empreender a partir do crescimento financeiro com dívidas sob controle é um ponto de partida privilegiado.",
     "riesgo": "As dívidas consomem capital que poderia ir para o negócio. Calcula bem quanto pode destinar a cada coisa.",
     "primer_paso": "Este mês faz o plano financeiro do negócio incluindo como as dívidas afetam o capital disponível."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "Crescendo em direção à tranquilidade total.",
     "resumen": "Crescimento financeiro com dívidas controladas buscando tranquilidade. Você está muito perto do objetivo.",
     "fortaleza": "Crescer enquanto gerencia dívidas e mira a tranquilidade é executar as três coisas ao mesmo tempo.",
     "riesgo": "A tranquilidade real chega quando as dívidas desaparecem. É o último passo que falta.",
     "primer_paso": "Este mês calcula a data exata em que fica livre de dívidas se priorizar o pagamento."
    },
    "libertad": {
     "score": 69,
     "titulo": "Crescendo para a liberdade, muito bem posicionado.",
     "resumen": "Crescimento com dívidas administráveis e visão de liberdade. O mapa está claro e o caminho também.",
     "fortaleza": "Crescer financeiramente enquanto mira a liberdade total é exatamente a atitude correta.",
     "riesgo": "As dívidas freiam a liberdade mesmo sendo administráveis. Fechá-las acelera tudo.",
     "primer_paso": "Este mês monta um calendário: data de zero dívidas e data do primeiro investimento em ativos."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 74,
     "titulo": "A um fechamento do nível ideal.",
     "resumen": "Crescendo, com dívida mínima e meta de casa. Feche essa dívida e o cenário fica praticamente perfeito.",
     "fortaleza": "Chegar a crescer financeiramente com só uma dívida pequena é resultado de um trabalho muito bem feito.",
     "riesgo": "Essa dívida pequena pode esperar, mas quanto antes fechar, mais cedo 100% da poupança vai para a casa.",
     "primer_paso": "Este mês calcula se vale mais a pena quitar a dívida de uma vez ou continuar as parcelas."
    },
    "emprender": {
     "score": 76,
     "titulo": "Quase no ponto ideal para começar.",
     "resumen": "Crescendo com dívida mínima e vontade de empreender. Feche essa dívida e você tem o cenário perfeito.",
     "fortaleza": "Uma única dívida pequena com crescimento financeiro e visão empreendedora é a combinação vencedora.",
     "riesgo": "A impaciência de empreender pode fazer você ignorar essa dívida. Não faça isso.",
     "primer_paso": "Coloca uma data: em X semanas quito a dívida, em Y semanas lanço o negócio."
    },
    "tranquilidad": {
     "score": 77,
     "titulo": "A tranquilidade já é quase sua.",
     "resumen": "Crescendo com uma dívida mínima buscando tranquilidade. Você está a semanas de ter exatamente o que busca.",
     "fortaleza": "Ter chegado a este ponto a partir de uma situação mais difícil demonstra que você executa bem os planos.",
     "riesgo": "Relaxar antes de fechar essa dívida pequena e ter o fundo completo seria o único erro possível.",
     "primer_paso": "Este mês fecha a dívida de uma vez se puder, e no mês seguinte começa o fundo de emergência."
    },
    "libertad": {
     "score": 75,
     "titulo": "Um passo da liberdade financeira total.",
     "resumen": "Crescendo, quase sem dívidas e com meta de liberdade. Você está literalmente a um passo do cenário ideal.",
     "fortaleza": "Crescer financeiramente com quase zero dívidas e visão de liberdade é exatamente o estado mental vencedor.",
     "riesgo": "O único risco é não capitalizar este momento privilegiado com um investimento concreto.",
     "primer_paso": "Este mês pesquisa o primeiro investimento em um ativo que pode fazer com sua poupança atual."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 82,
     "titulo": "Crescendo e limpo, o momento é agora.",
     "resumen": "Você poupa, não tem dívidas e quer casa própria. Você está no melhor cenário possível. Só falta executar.",
     "fortaleza": "Crescer financeiramente sem dívidas é o resultado de decisões consistentes. Você já sabe o que funciona.",
     "riesgo": "Sem um plano específico para a casa, a poupança pode ir para outras coisas. Você precisa de um objetivo fixo.",
     "primer_paso": "Este mês abre uma conta exclusiva para a casa e calcula a data em que pode comprar."
    },
    "emprender": {
     "score": 85,
     "titulo": "Pronto para o próximo nível.",
     "resumen": "Crescendo sem dívidas e com vontade de empreender. Este é o cenário ideal. A pergunta é quando, não se.",
     "fortaleza": "Empreender a partir do crescimento e sem dívidas multiplica exponencialmente as probabilidades de sucesso.",
     "riesgo": "A autoconfiança num bom momento pode levar a não planejar bem. O plano sempre importa.",
     "primer_paso": "Este mês define a data de lançamento, o produto mínimo viável e o primeiro cliente objetivo."
    },
    "tranquilidad": {
     "score": 84,
     "titulo": "Crescendo e em paz, o objetivo foi cumprido.",
     "resumen": "Você poupa, não tem dívidas e busca tranquilidade. Você provavelmente já tem mais do que percebe.",
     "fortaleza": "Crescer sem dívidas buscando tranquilidade é a combinação mais sólida que existe em finanças pessoais.",
     "riesgo": "A tranquilidade real requer um fundo de emergência sólido além da poupança regular.",
     "primer_paso": "Este mês verifica se tem pelo menos 3 meses de gastos guardados em um lugar separado."
    },
    "libertad": {
     "score": 83,
     "titulo": "No caminho direto para a liberdade financeira.",
     "resumen": "Crescendo, sem dívidas e com meta de liberdade. Você está exatamente onde precisa estar para alcançá-la.",
     "fortaleza": "A liberdade financeira a partir do crescimento e sem dívidas não é um sonho, é um plano com data.",
     "riesgo": "A liberdade requer renda passiva ou ativos que trabalhem por você. A poupança sozinha não basta.",
     "primer_paso": "Este mês pesquisa a primeira investimento concreto que pode fazer com sua poupança atual."
    }
   }
  }
 }
};
export function diagnostico(r, lang) {
  return DIAG[lang][r.situacion][r.deuda][r.meta];
}
