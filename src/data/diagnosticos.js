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
     "desc": "Chego ao fim do mês, mas não guardo nada",
     "value": "ajustado"
    },
    {
     "label": "Estável",
     "desc": "Pago tudo e sobra um pouco",
     "value": "estable"
    },
    {
     "label": "Crescendo",
     "desc": "Guardo dinheiro e quero investir",
     "value": "creciendo"
    }
   ]
  },
  {
   "id": "deuda",
   "pregunta": "Você tem dívidas ou empréstimos ativos?",
   "sub": "Vale parcela, fiado e empréstimo de amigo.",
   "opciones": [
    {
     "label": "Sim, e estão me sufocando",
     "desc": "Não dou conta de pagar",
     "value": "deudas_criticas"
    },
    {
     "label": "Sim, sob controle",
     "desc": "Pago, mas aperta",
     "value": "deudas_manejables"
    },
    {
     "label": "Só uma, pequena",
     "desc": "Falta pouco para quitar",
     "value": "deuda_chica"
    },
    {
     "label": "Sem dívidas",
     "desc": "Não devo nada a ninguém",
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
     "desc": "Abrir ou fazer crescer meu negócio",
     "value": "emprender"
    },
    {
     "label": "Tranquilidade",
     "desc": "Só quero me livrar das dívidas",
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
     "primer_paso": "Este mes calculá exactamente cuánto debés en total. Un número concreto."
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
     "primer_paso": "Calculá cuánto necesitás para vivir un mes básico. Esa es tu red de seguridad mínima."
    },
    "tranquilidad": {
     "score": 32,
     "titulo": "La tranquilidad está más cerca de lo que creés.",
     "resumen": "Con deudas manejables y el objetivo de tranquilizarte, tenés una combinación que puede resolverse en 90 días.",
     "fortaleza": "Reconocer que querés tranquilidad antes que crecimiento es una decisión madura.",
     "riesgo": "La tranquilidad sin fondo de emergencia dura poco.",
     "primer_paso": "Calculá cuánto pagarías de más si cancelás la deuda más chica antes. Empezá por esa."
    },
    "libertad": {
     "score": 29,
     "titulo": "Libertad con base sólida, ese es el camino.",
     "resumen": "Soñás en grande con una situación difícil. La clave es construir la base sin abandonar el sueño.",
     "fortaleza": "Combinar ambición con consciencia de tu situación es exactamente lo que hace falta.",
     "riesgo": "Moverse hacia la libertad sin resolver lo urgente puede terminar en más deudas.",
     "primer_paso": "Este mes definí una meta financiera concreta para los próximos 3 meses."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 48,
     "titulo": "Sin deudas y con meta, vas bien.",
     "resumen": "No llegar a fin de mes pero estar libre de deudas es una situación especial. El problema es el gasto, no el pasado.",
     "fortaleza": "Vivir sin deudas cuando el dinero ajusta requiere disciplina real.",
     "riesgo": "Sin deudas pero sin ahorro, cualquier gasto grande obliga a endeudarse.",
     "primer_paso": "Calculá cuánto necesitás ahorrar por mes para la cuota inicial de una casa en 2 años."
    },
    "emprender": {
     "score": 50,
     "titulo": "Sin deudas y con visión, la base está.",
     "resumen": "Libre de deudas y con ganas de emprender es uno de los mejores puntos de partida posibles.",
     "fortaleza": "Emprender sin deudas significa que el negocio no nace con carga.",
     "riesgo": "Sin capital inicial, emprender puede requerir endeudarse.",
     "primer_paso": "Este mes anotá el costo total de arrancar tu negocio."
    },
    "tranquilidad": {
     "score": 52,
     "titulo": "La tranquilidad está más cerca de lo que creés.",
     "resumen": "Sin deudas y buscando tranquilidad, tu situación tiene una base sólida. Solo falta construir sobre ella.",
     "fortaleza": "Cero deudas es el activo más valioso que podés tener ahora.",
     "riesgo": "Sin ahorro de emergencia, la tranquilidad es frágil.",
     "primer_paso": "Este mes abrí un lugar separado y poné aunque sea el 5% de tu ingreso."
    },
    "libertad": {
     "score": 51,
     "titulo": "Sin deudas y soñando en grande, perfecto.",
     "resumen": "La libertad financiera sin deudas de por medio es un camino más corto.",
     "fortaleza": "Cero deudas con metas grandes es la combinación ideal.",
     "riesgo": "La libertad financiera requiere ingresos crecientes o activos.",
     "primer_paso": "Este mes investigá una fuente de ingreso adicional sin inversión inicial."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 38,
     "titulo": "Casi limpio, y con una meta clara.",
     "resumen": "Llegás justo pero tenés solo una deuda pequeña y una meta concreta.",
     "fortaleza": "Una sola deuda pequeña cuando la situación es difícil es un logro real.",
     "riesgo": "Sin cancelar esa deuda chica pronto, puede crecer o distraerte.",
     "primer_paso": "Calculá cuándo podés cancelar esa deuda de una vez."
    },
    "emprender": {
     "score": 40,
     "titulo": "Un paso de empezar, literal.",
     "resumen": "Con una sola deuda pequeña y ganas de emprender, estás en un punto de arranque real.",
     "fortaleza": "Casi sin deudas queriendo emprender es una posición envidiable.",
     "riesgo": "Emprender con ingresos ajustados requiere retorno rápido.",
     "primer_paso": "Cancelá la deuda chica primero, aunque tarde un mes más."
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
     "primer_paso": "Este mes definí qué significa libertad financiera para vos en números concretos."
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
     "primer_paso": "Listá todas tus deudas con el monto y la tasa. La más cara va primero."
    },
    "emprender": {
     "score": 33,
     "titulo": "El emprendimiento puede ser la salida, con plan.",
     "resumen": "Ajustado con deudas pero queriendo emprender. El camino es posible si el negocio genera flujo rápido.",
     "fortaleza": "Ver el emprendimiento como solución es pensar estratégicamente.",
     "riesgo": "Un negocio que no genera en 3 meses puede hundir una situación ya ajustada.",
     "primer_paso": "Pensá en un servicio que podés ofrecer este mes con lo que ya sabés hacer."
    },
    "tranquilidad": {
     "score": 36,
     "titulo": "La tranquilidad es posible, en 90 días.",
     "resumen": "Ajustado con deudas pero con el objetivo claro de tranquilizarte.",
     "fortaleza": "Priorizar la tranquilidad sobre el crecimiento cuando estás ajustado es inteligente.",
     "riesgo": "Sin atacar las deudas activamente, la tranquilidad se sigue alejando.",
     "primer_paso": "Llamá a uno de tus acreedores y pedí renegociar la cuota."
    },
    "libertad": {
     "score": 34,
     "titulo": "Libertad grande, base por construir.",
     "resumen": "Soñás con libertad financiera desde un punto ajustado con deudas. El sueño es válido, la base necesita trabajo.",
     "fortaleza": "Mantener la visión de libertad cuando la situación aprieta es lo que separa a los que progresan.",
     "riesgo": "Sin resolver lo urgente, la libertad puede tardar mucho más.",
     "primer_paso": "Este mes separá lo urgente de lo importante. Las deudas son urgentes."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 55,
     "titulo": "Ajustado y limpio, muy buen punto.",
     "resumen": "Llegás a fin de mes sin deudas. Eso es más de lo que tiene la mitad de la gente.",
     "fortaleza": "Vivir ajustado sin endeudarse requiere disciplina real.",
     "riesgo": "Sin ahorro activo, la casa propia puede sentirse siempre lejana.",
     "primer_paso": "Calculá cuánto necesitás para la cuota inicial y dividí entre 24 meses."
    },
    "emprender": {
     "score": 57,
     "titulo": "Base limpia para empezar algo propio.",
     "resumen": "Ajustado pero sin deudas y con visión de emprender. La combinación correcta.",
     "fortaleza": "Sin deudas tenés libertad de movimiento.",
     "riesgo": "Emprender con ingresos ajustados requiere ser lean desde el día uno.",
     "primer_paso": "Este mes validá tu idea con 5 personas reales."
    },
    "tranquilidad": {
     "score": 58,
     "titulo": "Tranquilidad al alcance, un fondo es todo.",
     "resumen": "Sin deudas y llegando a fin de mes, la tranquilidad depende de un solo paso.",
     "fortaleza": "Llegar sin deudas ya es tranquilidad parcial.",
     "riesgo": "Un mes de emergencias sin fondo puede obligarte a endeudarte.",
     "primer_paso": "Este mes empezá a guardar el 5% de tu ingreso en un lugar separado."
    },
    "libertad": {
     "score": 56,
     "titulo": "Sin deudas y soñando, la base está.",
     "resumen": "Ajustado pero limpio con metas de libertad. Estás construyendo sobre terreno firme.",
     "fortaleza": "La libertad financiera sin deudas es más alcanzable de lo que se cree.",
     "riesgo": "Los ingresos ajustados limitan la velocidad de crecimiento.",
     "primer_paso": "Este mes investigá una habilidad tuya que podría generar ingreso extra."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 44,
     "titulo": "Manejable y con meta concreta, bien.",
     "resumen": "Ajustado con deudas controladas y la meta de tener casa propia.",
     "fortaleza": "Tener deudas manejables mientras llegás a fin de mes muestra que sabés administrarte.",
     "riesgo": "Sin cancelar las deudas primero, ahorrar para la casa cuesta el doble.",
     "primer_paso": "Calculá en cuántos meses podés cancelar todas tus deudas."
    },
    "emprender": {
     "score": 42,
     "titulo": "Casi listo para arrancar, falta la base.",
     "resumen": "Ajustado con deudas manejables y ganas de emprender. Con un plan de 6 meses el escenario puede cambiar.",
     "fortaleza": "Querer emprender con las deudas bajo control muestra que entendés que necesitás una base.",
     "riesgo": "Emprender antes de cancelar las deudas divide tu energía.",
     "primer_paso": "Hacé una lista de todo lo que necesitarías para emprender y el costo de cada cosa."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "Tranquilidad en construcción, va bien.",
     "resumen": "Con deudas manejables y el objetivo de tranquilizarte, el camino es claro.",
     "fortaleza": "Priorizar la tranquilidad cuando tenés deudas es la decisión correcta.",
     "riesgo": "Sin un plan de pago activo, las deudas manejables pueden volverse problemáticas.",
     "primer_paso": "Este mes destiná un monto fijo extra a la deuda más pequeña."
    },
    "libertad": {
     "score": 43,
     "titulo": "Libertad con plan, es posible.",
     "resumen": "Ajustado, con deudas controladas y soñando con libertad.",
     "fortaleza": "Ver la libertad como meta mientras gestionás deudas muestra madurez financiera.",
     "riesgo": "La libertad financiera requiere primero estabilidad.",
     "primer_paso": "Este mes definí qué significa exactamente libertad financiera para vos."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 50,
     "titulo": "Casi listo para el gran paso.",
     "resumen": "Ajustado con una deuda chica y la meta de casa propia.",
     "fortaleza": "Reducir las deudas a una sola pequeña mientras llegás a fin de mes es un logro.",
     "riesgo": "Sin acelerar el ahorro después de cancelar la deuda, el objetivo puede dilatarse.",
     "primer_paso": "Calculá cuánto antes podés cancelar la deuda si le ponés un monto extra."
    },
    "emprender": {
     "score": 52,
     "titulo": "A un paso del arranque.",
     "resumen": "Una deuda chica y ganas de emprender. Cancelá eso primero y tenés el escenario ideal.",
     "fortaleza": "Casi sin deudas queriendo emprender, estás en la posición que muchos quisieran.",
     "riesgo": "La impaciencia de emprender antes de cerrar esa deuda puede complicar el arranque.",
     "primer_paso": "Poné una fecha para cancelar la deuda y otra para arrancar el negocio."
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
     "primer_paso": "Este mes investigá cómo aumentar tus ingresos aunque sea un 10%."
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
     "primer_paso": "Este mes abrí una cuenta exclusiva para la casa y hacé el primer depósito."
    },
    "emprender": {
     "score": 70,
     "titulo": "El momento ideal para arrancar.",
     "resumen": "Estable, sin deudas y queriendo emprender. Difícilmente vas a tener un escenario mejor.",
     "fortaleza": "Emprender desde la estabilidad y sin deudas multiplica las chances de éxito.",
     "riesgo": "La comodidad de la estabilidad puede frenar el primer paso.",
     "primer_paso": "Este mes definí la fecha de lanzamiento de tu negocio en el calendario."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "La tranquilidad ya es tuya, solo falta asegurarla.",
     "resumen": "Estable y sin deudas buscando tranquilidad. Estás muy cerca.",
     "fortaleza": "Alcanzar estabilidad sin deudas con consciencia de que querés tranquilidad es sabiduría financiera.",
     "riesgo": "La tranquilidad sin fondo de emergencia depende de que nada salga mal.",
     "primer_paso": "Este mes calculá 3 meses de tus gastos básicos. Esa es tu meta del fondo."
    },
    "libertad": {
     "score": 69,
     "titulo": "Estable hoy, libre mañana, el camino está.",
     "resumen": "Estabilidad sin deudas con metas de libertad. La base está construida.",
     "fortaleza": "Alcanzar estabilidad sin deudas ya es libertad parcial.",
     "riesgo": "La libertad financiera total requiere activos que generen ingresos.",
     "primer_paso": "Este mes investigá una inversión simple con bajo riesgo para empezar."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 58,
     "titulo": "Bien encaminado, con un ajuste final.",
     "resumen": "Estable con deudas manejables y meta de casa.",
     "fortaleza": "Manejar deudas mientras cubrís gastos es una habilidad concreta.",
     "riesgo": "Ahorrar para la casa mientras pagás deudas divide el esfuerzo.",
     "primer_paso": "Calculá en cuánto tiempo cancelás las deudas si las priorizás."
    },
    "emprender": {
     "score": 60,
     "titulo": "Estable con plan, casi listo.",
     "resumen": "Estabilidad con deudas manejables y visión de emprender.",
     "fortaleza": "Querer emprender desde la estabilidad con deudas bajo control es la posición correcta.",
     "riesgo": "Emprender mientras pagás deudas divide el capital disponible.",
     "primer_paso": "¿Cuánto antes emprendés si cancelás las deudas primero? Hacé ese cálculo."
    },
    "tranquilidad": {
     "score": 62,
     "titulo": "La tranquilidad está cerca, último paso.",
     "resumen": "Estable, con deudas manejables y buscando tranquilidad.",
     "fortaleza": "Buscar tranquilidad cuando la situación es estable es construir sobre lo que funciona.",
     "riesgo": "Las deudas manejables de hoy pueden volverse difíciles si la situación cambia.",
     "primer_paso": "Este mes acelerá el pago de la deuda más pequeña."
    },
    "libertad": {
     "score": 59,
     "titulo": "Estable y con visión, bien posicionado.",
     "resumen": "Estabilidad con deudas controladas y metas de libertad.",
     "fortaleza": "La libertad financiera desde la estabilidad es mucho más alcanzable que desde el caos.",
     "riesgo": "Las deudas frenan la acumulación de capital necesaria para la libertad.",
     "primer_paso": "Este mes definí en qué orden atacás las deudas."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 63,
     "titulo": "Muy cerca del siguiente nivel.",
     "resumen": "Estable, casi sin deudas y con meta de casa.",
     "fortaleza": "Llegar a una sola deuda pequeña desde la estabilidad es un recorrido exitoso.",
     "riesgo": "Sin cancelar esa deuda pronto, puede postergarse indefinidamente.",
     "primer_paso": "Calculá cuánto antes podés cancelar esa deuda con un extra."
    },
    "emprender": {
     "score": 65,
     "titulo": "Listo para el siguiente capítulo.",
     "resumen": "Estable, con deuda mínima y ganas de emprender.",
     "fortaleza": "Una sola deuda pequeña con estabilidad es el punto de partida perfecto.",
     "riesgo": "La impaciencia puede llevar a emprender antes de cerrar esa deuda.",
     "primer_paso": "Cerrá la deuda primero. Después definí la fecha de lanzamiento."
    },
    "tranquilidad": {
     "score": 66,
     "titulo": "La tranquilidad está a días de distancia.",
     "resumen": "Estable, casi sin deudas y buscando tranquilidad. Estás a semanas de conseguirla.",
     "fortaleza": "Haber llegado a este punto demuestra que podés ejecutar un plan.",
     "riesgo": "Relajarse antes de tener el fondo completo puede dejar una vulnerabilidad.",
     "primer_paso": "Cerrá la deuda chica y el mes siguiente arrancá el fondo de emergencia."
    },
    "libertad": {
     "score": 64,
     "titulo": "Un paso de ser completamente libre.",
     "resumen": "Estable, casi sin deudas y con metas de libertad.",
     "fortaleza": "Casi cero deudas con visión de libertad es el estado mental ganador.",
     "riesgo": "La libertad real requiere ingresos que crezcan además de deudas que desaparezcan.",
     "primer_paso": "Este mes investigá cómo invertir el monto que hoy pagás de deuda."
    }
   },
   "deudas_criticas": {
    "casa": {
     "score": 45,
     "titulo": "Estable pero con una carga que liberar.",
     "resumen": "Cubrís gastos pero las deudas pesan. La estabilidad es un punto de apoyo real.",
     "fortaleza": "Ser estable con deudas que asfixian es resistencia real.",
     "riesgo": "La estabilidad puede dar falsa tranquilidad mientras las deudas crecen solas.",
     "primer_paso": "Identificá la deuda con mayor interés y calculá cuánto te cuesta por mes no pagarla."
    },
    "emprender": {
     "score": 43,
     "titulo": "Estabilidad más deudas más sueño, hay orden.",
     "resumen": "Querés emprender desde la estabilidad pero con deudas pesadas. Primero las deudas.",
     "fortaleza": "Mantener estabilidad con deudas fuertes ya es un logro.",
     "riesgo": "Emprender con deudas que asfixian puede colapsar la estabilidad actual.",
     "primer_paso": "Calculá cuánto tiempo necesitás para que tus deudas sean manejables."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "La tranquilidad requiere atacar las deudas.",
     "resumen": "Estable pero con deudas que asfixian buscando tranquilidad. Hay que atacar las deudas.",
     "fortaleza": "Reconocer que las deudas son el obstáculo principal es el diagnóstico correcto.",
     "riesgo": "Ignorar las deudas esperando que mejoren solas solo aumenta la distancia.",
     "primer_paso": "Este mes llamá a tus acreedores y renegociá las condiciones."
    },
    "libertad": {
     "score": 44,
     "titulo": "La libertad pasa primero por las deudas.",
     "resumen": "Estable con deudas que pesan y soñando con libertad. El camino requiere orden claro.",
     "fortaleza": "Tener visión de libertad con deudas fuertes pero estabilidad muestra que no perdiste el norte.",
     "riesgo": "Sin atacar las deudas directamente, la libertad puede tardar décadas.",
     "primer_paso": "Este mes armá un plan de ataque de deudas: de la más cara a la más barata."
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
     "primer_paso": "Este mes abrí una cuenta exclusiva para la casa y calculá la fecha de compra."
    },
    "emprender": {
     "score": 85,
     "titulo": "Listo para el siguiente nivel.",
     "resumen": "Creciendo sin deudas y con ganas de emprender. Este es el escenario ideal.",
     "fortaleza": "Emprender desde el crecimiento y sin deudas multiplica las probabilidades de éxito.",
     "riesgo": "La sobreconfianza en un buen momento puede llevar a no planificar bien.",
     "primer_paso": "Este mes definí la fecha de lanzamiento, el producto mínimo y el primer cliente."
    },
    "tranquilidad": {
     "score": 84,
     "titulo": "Creciendo y en paz, el objetivo está cumplido.",
     "resumen": "Ahorrás, no tenés deudas y buscás tranquilidad. Probablemente ya la tenés.",
     "fortaleza": "Crecer sin deudas buscando tranquilidad es la combinación más sólida que existe.",
     "riesgo": "La tranquilidad real requiere un fondo de emergencia sólido.",
     "primer_paso": "Este mes verificá que tengas al menos 3 meses de gastos guardados."
    },
    "libertad": {
     "score": 83,
     "titulo": "En camino directo a la libertad financiera.",
     "resumen": "Creciendo, sin deudas y con meta de libertad. Estás exactamente donde tenés que estar.",
     "fortaleza": "La libertad financiera desde el crecimiento y sin deudas no es un sueño, es un plan.",
     "riesgo": "La libertad requiere ingresos pasivos o activos que trabajen por vos.",
     "primer_paso": "Este mes investigá la primera inversión concreta que podés hacer."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 68,
     "titulo": "Creciendo con deudas, casi perfecto.",
     "resumen": "Ahorrás con deudas manejables y meta de casa.",
     "fortaleza": "Crecer mientras gestionás deudas demuestra capacidad real de administración.",
     "riesgo": "Las deudas frenan la velocidad de acumulación para la casa.",
     "primer_paso": "Calculá si conviene más acelerar el pago de deudas o aumentar el ahorro."
    },
    "emprender": {
     "score": 70,
     "titulo": "Creciendo y listo para emprender, casi.",
     "resumen": "La combinación de crecimiento con deudas manejables y visión emprendedora es muy fuerte.",
     "fortaleza": "Emprender desde el crecimiento con deudas bajo control es un punto privilegiado.",
     "riesgo": "Las deudas consumen capital que podría ir al negocio.",
     "primer_paso": "Hacé el plan financiero del negocio incluyendo cómo afectan las deudas."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "Creciendo hacia la tranquilidad total.",
     "resumen": "Crecimiento con deudas controladas buscando tranquilidad.",
     "fortaleza": "Crecer mientras gestionás deudas y apuntás a la tranquilidad es ejecutar todo a la vez.",
     "riesgo": "La tranquilidad real llega cuando las deudas desaparecen.",
     "primer_paso": "Este mes calculá la fecha exacta en que quedás libre de deudas."
    },
    "libertad": {
     "score": 69,
     "titulo": "Creciendo hacia la libertad, muy bien posicionado.",
     "resumen": "Crecimiento con deudas manejables y visión de libertad.",
     "fortaleza": "Crecer financieramente mientras apuntás a la libertad total es la actitud correcta.",
     "riesgo": "Las deudas frenan la libertad aunque sean manejables.",
     "primer_paso": "Armá un calendario: fecha de cero deudas y fecha de primera inversión."
    }
   },
   "deudas_criticas": {
    "casa": {
     "score": 52,
     "titulo": "Creciendo a pesar de todo, respeto.",
     "resumen": "Ahorrás con deudas que asfixian. Eso muestra una fuerza real.",
     "fortaleza": "Crecer con deudas pesadas es algo que muy poca gente logra.",
     "riesgo": "Las deudas con altos intereses pueden crecer más rápido que tus ahorros.",
     "primer_paso": "Este mes compará la tasa de tus deudas vs el rendimiento de tus ahorros."
    },
    "emprender": {
     "score": 50,
     "titulo": "Capacidad de crecer, ahora con orden.",
     "resumen": "Si crecés con deudas pesadas, imaginá lo que podés hacer sin ellas.",
     "fortaleza": "Crecer con deudas que asfixian demuestra capacidad empresarial concreta.",
     "riesgo": "Emprender con deudas fuertes puede desestabilizar hasta el crecimiento que ya lograste.",
     "primer_paso": "Calculá cuánto capital liberarías por mes si resolvieras las deudas."
    },
    "tranquilidad": {
     "score": 53,
     "titulo": "Crecés pero las deudas frenan la paz.",
     "resumen": "Crecimiento con deudas que asfixian buscando tranquilidad.",
     "fortaleza": "Buscar tranquilidad cuando crecés con deudas pesadas es sabiduría pura.",
     "riesgo": "Crecer e ignorar las deudas pesadas es como correr con una mochila llena.",
     "primer_paso": "Destiná toda la capacidad de ahorro extra a atacar la deuda con mayor tasa."
    },
    "libertad": {
     "score": 51,
     "titulo": "Potencial de libertad, primero orden.",
     "resumen": "Crecés con deudas fuertes y visión de libertad. El potencial es enorme.",
     "fortaleza": "Crecer con deudas pesadas y visión de libertad demuestra resiliencia y ambición.",
     "riesgo": "La libertad con deudas de altos intereses requiere primero vencer esas deudas.",
     "primer_paso": "Armá un plan de ataque de deudas de 6 meses."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 74,
     "titulo": "A un cierre de estar en el nivel ideal.",
     "resumen": "Creciendo, con deuda mínima y meta de casa.",
     "fortaleza": "Crecer con solo una deuda chica es resultado de trabajo muy bien hecho.",
     "riesgo": "Cuanto antes cierres esa deuda, antes el 100% va a la casa.",
     "primer_paso": "Calculá si conviene cancelar la deuda de una vez o seguir las cuotas."
    },
    "emprender": {
     "score": 76,
     "titulo": "Casi en el punto ideal para arrancar.",
     "resumen": "Creciendo con deuda mínima y ganas de emprender.",
     "fortaleza": "Una sola deuda pequeña con crecimiento y visión emprendedora es la combinación ganadora.",
     "riesgo": "La impaciencia puede hacer que pases por alto esa deuda.",
     "primer_paso": "Poné una fecha para cancelar la deuda y otra para arrancar el negocio."
    },
    "tranquilidad": {
     "score": 77,
     "titulo": "La tranquilidad ya es casi tuya.",
     "resumen": "Creciendo con una deuda mínima buscando tranquilidad.",
     "fortaleza": "Haber llegado a este punto demuestra que ejecutás bien los planes.",
     "riesgo": "Relajarse antes de cerrar esa deuda chica y tener el fondo completo sería el único error.",
     "primer_paso": "Este mes cerrá la deuda si podés, y el mes siguiente arrancá el fondo."
    },
    "libertad": {
     "score": 75,
     "titulo": "Un paso de la libertad financiera total.",
     "resumen": "Creciendo, casi sin deudas y con meta de libertad.",
     "fortaleza": "Casi cero deudas con visión de libertad es exactamente el estado mental ganador.",
     "riesgo": "El único riesgo es no capitalizar este momento con una inversión concreta.",
     "primer_paso": "Este mes investigá la primera inversión en un activo que podés hacer ahora."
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
     "primer_paso": "Este mês, anote no papel todas as suas dívidas com o valor exato. Só vê-las juntas já é o primeiro passo."
    },
    "emprender": {
     "score": 22,
     "titulo": "Sonho grande, momento difícil, mas é possível.",
     "resumen": "Você quer empreender, mas as dívidas e a situação atual travam tudo. Não é impossível, mas precisa de um plano que comece de onde você está agora.",
     "fortaleza": "Ter o sonho de empreender no momento mais difícil diz que você tem visão. Isso não é para qualquer um.",
     "riesgo": "Empreender sem estabilidade básica pode somar mais pressão. Primeiro a base, depois o voo.",
     "primer_paso": "Anote uma única ideia de negócio simples que pode começar com menos de R$ 200. Só uma."
    },
    "tranquilidad": {
     "score": 20,
     "titulo": "Você quer paz, e dá para chegar lá.",
     "resumen": "Sua meta mais urgente é sair das dívidas e ter tranquilidade. É a meta mais honesta e poderosa que você pode ter agora.",
     "fortaleza": "Saber que o que você mais quer é tranquilidade já coloca você no caminho certo. Não é resignação, é sabedoria.",
     "riesgo": "Sem um plano concreto de pagamento, as dívidas crescem sozinhas e a tranquilidade se afasta.",
     "primer_paso": "Este mês, fale com um dos seus credores e peça um plano de pagamento. Muitos preferem receber menos a não receber nada."
    },
    "libertad": {
     "score": 19,
     "titulo": "A liberdade começa por arrumar a casa.",
     "resumen": "Você sonha em crescer, mas as dívidas são o primeiro obstáculo real. A liberdade financeira começa por resolver o que está mais perto.",
     "fortaleza": "Ter metas grandes no pior momento significa que você não desistiu. Isso tem muito valor.",
     "riesgo": "Ignorar a situação atual para focar só no grande sonho pode fazer tudo piorar.",
     "primer_paso": "Este mês, calcule exatamente quanto você deve no total. Um número concreto, não uma sensação."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 30,
     "titulo": "Apertado, mas com rumo. Isso muda tudo.",
     "resumen": "Não chegar ao fim do mês, com as dívidas sob controle, é uma situação difícil, mas tem solução. O problema não é sua renda, é como ela está distribuída.",
     "fortaleza": "Se as dívidas estão sob controle, você ainda está no comando.",
     "riesgo": "Sem mudar o padrão de gasto, o próximo mês vai ser igual. O ciclo se quebra com um plano, não com esperança.",
     "primer_paso": "Anote os 3 maiores gastos do seu mês. Veja qual deles dá para reduzir pelo menos 10% este mês."
    },
    "emprender": {
     "score": 28,
     "titulo": "O negócio pode ser sua saída, com organização.",
     "resumen": "Você quer empreender e tem as dívidas sob controle. A combinação pode funcionar se o negócio ajudar a aumentar a renda sem somar risco.",
     "fortaleza": "Ver no próprio negócio uma saída financeira é pensar como empresário. É uma vantagem real.",
     "riesgo": "Um negócio novo soma gastos antes de gerar receita. Você precisa de um colchão mínimo antes de começar.",
     "primer_paso": "Calcule quanto precisa para viver um mês com o básico. Esse número é sua rede de segurança mínima antes de empreender."
    },
    "tranquilidad": {
     "score": 32,
     "titulo": "A tranquilidade está mais perto do que você pensa.",
     "resumen": "Com as dívidas sob controle e vontade de ter tranquilidade, sua situação pode melhorar em 90 dias com um plano.",
     "fortaleza": "Reconhecer que você quer tranquilidade antes de crescimento é uma decisão madura.",
     "riesgo": "A tranquilidade sem um fundo de emergência dura pouco. O próximo imprevisto pode desestabilizar tudo.",
     "primer_paso": "Calcule quanto precisaria pagar a mais por mês para quitar uma dívida pequena antes do prazo. Comece pela menor."
    },
    "libertad": {
     "score": 29,
     "titulo": "Liberdade com base sólida: esse é o caminho.",
     "resumen": "Você sonha grande em uma situação difícil. A chave é construir a base sem abandonar o sonho.",
     "fortaleza": "Combinar ambição com consciência da sua situação atual é exatamente o que faz você avançar.",
     "riesgo": "Buscar a liberdade sem resolver o urgente pode acabar em mais dívidas e menos liberdade.",
     "primer_paso": "Este mês, defina uma meta financeira concreta para os próximos 3 meses. Um número, uma data."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 38,
     "titulo": "Quase sem dívidas e com uma meta clara.",
     "resumen": "O mês aperta, mas você tem só uma dívida pequena e uma meta concreta. Está mais perto do que parece.",
     "fortaleza": "Ter uma única dívida pequena numa situação difícil é uma conquista real. Muita gente não chega até aqui.",
     "riesgo": "Se você não quitar essa dívida logo, ela pode se arrastar e tirar o que você guardaria para a casa.",
     "primer_paso": "Calcule quando consegue quitar essa dívida se colocar um valor extra este mês."
    },
    "emprender": {
     "score": 40,
     "titulo": "Um passo para começar, literalmente.",
     "resumen": "Com uma única dívida pequena e vontade de empreender, você está num ponto de partida real.",
     "fortaleza": "Quase sem dívidas e querendo empreender, você está onde muitos empreendedores gostariam de estar.",
     "riesgo": "A pressa pode levar você a empreender antes de quitar essa dívida. Vale a pena esperar um pouco.",
     "primer_paso": "Defina uma data para quitar a dívida e outra para começar o negócio. Anote as duas."
    },
    "tranquilidad": {
     "score": 42,
     "titulo": "A tranquilidade está a um passo.",
     "resumen": "Quase sem dívidas e buscando tranquilidade. Você está muito perto: mais alguns meses de disciplina e chega lá.",
     "fortaleza": "Ter reduzido tudo a uma dívida pequena é resultado de trabalho real. Não caiu do céu.",
     "riesgo": "Comemorar antes de completar o fundo de emergência pode deixar você vulnerável ao primeiro imprevisto.",
     "primer_paso": "Quando quitar a dívida, passe a colocar esse mesmo valor todo mês no fundo de emergência."
    },
    "libertad": {
     "score": 39,
     "titulo": "Quase livre, e você sabe disso.",
     "resumen": "Uma dívida pequena não segura você. Com organização, a liberdade está mais perto do que para a maioria das pessoas.",
     "fortaleza": "Sonhar grande quase sem dívidas é uma combinação poderosa. Você está construindo sobre uma base real.",
     "riesgo": "Sem renda crescente, a liberdade financeira é difícil de manter mesmo sem dívidas.",
     "primer_paso": "Este mês, defina exatamente o que liberdade financeira significa para você, em números."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 48,
     "titulo": "Sem dívidas e com uma meta, você está indo bem.",
     "resumen": "Você não chega ao fim do mês, mas está livre de dívidas. O problema é o gasto de hoje, não o passado.",
     "fortaleza": "Viver sem dívidas quando o dinheiro aperta exige disciplina de verdade. Isso já diz muito sobre você.",
     "riesgo": "Sem dívidas, mas também sem reserva, qualquer gasto grande obriga você a se endividar de novo.",
     "primer_paso": "Calcule quanto precisa poupar por mês para a entrada de uma casa em 2 anos. Um número real."
    },
    "emprender": {
     "score": 50,
     "titulo": "Sem dívidas e com visão, a base já existe.",
     "resumen": "Estar livre de dívidas e com vontade de empreender é um dos melhores pontos de partida.",
     "fortaleza": "Empreender sem dívidas significa que o negócio já nasce leve. Você tem liberdade para se mexer.",
     "riesgo": "Sem capital inicial, você pode acabar se endividando para empreender. Planeje isso antes de começar.",
     "primer_paso": "Este mês, anote o custo total de começar seu negócio. Cada item, com valor exato."
    },
    "tranquilidad": {
     "score": 52,
     "titulo": "Sem dívidas e buscando paz, a base já existe.",
     "resumen": "Sem dívidas e buscando tranquilidade, sua situação tem uma base sólida. Só falta construir sobre ela.",
     "fortaleza": "Não ter dívidas é a coisa mais valiosa que você pode ter agora. Está no caminho certo.",
     "riesgo": "Sem poupança de emergência, a tranquilidade é frágil. O próximo imprevisto pode desfazer tudo.",
     "primer_paso": "Este mês, separe um lugar só para isso e coloque pelo menos 5% da sua renda. Mesmo que seja pouco."
    },
    "libertad": {
     "score": 51,
     "titulo": "Sem dívidas e sonhando grande. Perfeito.",
     "resumen": "Para quem não tem dívidas, o caminho até a liberdade financeira é mais curto. Você está no ponto de partida certo.",
     "fortaleza": "Nenhuma dívida e metas grandes: a combinação ideal para construir algo real e duradouro.",
     "riesgo": "A liberdade financeira depende de uma renda que cresça ou de investimentos. A estabilidade sozinha não basta.",
     "primer_paso": "Este mês, procure uma renda extra, mesmo pequena, que dê para começar sem investir."
    }
   }
  },
  "ajustado": {
   "deudas_criticas": {
    "casa": {
     "score": 35,
     "titulo": "Apertado e com peso nas costas, mas tem saída.",
     "resumen": "Você chega ao fim do mês, mas as dívidas levam tudo o que sobraria. A boa notícia é que você chega.",
     "fortaleza": "Chegar ao fim do mês com dívidas que sufocam exige uma habilidade de verdade.",
     "riesgo": "Com dívidas pesadas e sem folga, qualquer mês ruim pode quebrar o equilíbrio. O risco é real.",
     "primer_paso": "Liste todas as suas dívidas com o valor e a taxa. A mais cara em juros vai primeiro."
    },
    "emprender": {
     "score": 33,
     "titulo": "Empreender pode ser sua saída, com um plano.",
     "resumen": "Apertado, com dívidas e querendo empreender. Dá certo se o negócio trouxer dinheiro rápido.",
     "fortaleza": "Ver o negócio como solução, e não só como sonho, é pensar com estratégia. Pouca gente faz isso.",
     "riesgo": "Um negócio que não gera renda nos primeiros 3 meses pode afundar uma situação já apertada.",
     "primer_paso": "Pense em um serviço que você pode oferecer este mês com o que já sabe fazer. Sem investimento."
    },
    "tranquilidad": {
     "score": 36,
     "titulo": "A tranquilidade é possível, em 90 dias.",
     "resumen": "Apertado e com dívidas, mas com um objetivo claro: ter tranquilidade. Um plano de 90 dias pode mudar tudo.",
     "fortaleza": "Priorizar a tranquilidade em vez do crescimento quando o dinheiro aperta é uma decisão inteligente.",
     "riesgo": "Se você não atacar as dívidas, a tranquilidade vai continuar se afastando.",
     "primer_paso": "Ligue para um dos seus credores e peça para renegociar a parcela. Agora, não depois."
    },
    "libertad": {
     "score": 34,
     "titulo": "Sonho grande, base por construir.",
     "resumen": "Você sonha com liberdade financeira, mas as dívidas apertam. O sonho vale; a base ainda precisa de trabalho.",
     "fortaleza": "Manter a visão de liberdade quando a situação aperta é o que separa quem avança de quem para no caminho.",
     "riesgo": "Sem resolver o urgente primeiro, a liberdade pode demorar muito mais do que o necessário.",
     "primer_paso": "Este mês, separe o que é urgente do que é importante. As dívidas são urgentes. A liberdade é importante."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 44,
     "titulo": "Sob controle e com uma meta concreta. Muito bem.",
     "resumen": "Apertado, com as dívidas controladas e o sonho da casa própria. O caminho existe e não é tão longo.",
     "fortaleza": "Manter as dívidas sob controle e ainda chegar ao fim do mês mostra que você sabe se organizar.",
     "riesgo": "Sem quitar as dívidas primeiro, juntar para a casa vai demorar muito mais.",
     "primer_paso": "Calcule em quantos meses pode quitar todas as dívidas. Esse prazo é sua primeira meta."
    },
    "emprender": {
     "score": 42,
     "titulo": "Quase pronto para começar. Falta a base.",
     "resumen": "Apertado, com as dívidas sob controle e vontade de empreender. Com um plano de 6 meses o cenário pode mudar.",
     "fortaleza": "Querer empreender com as dívidas sob controle mostra que você entende que precisa de uma base.",
     "riesgo": "Empreender antes de quitar as dívidas divide sua energia e seu capital. Primeiro, arrume a casa.",
     "primer_paso": "Faça uma lista de tudo que precisaria para empreender e o custo de cada coisa."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "Tranquilidade em construção. Está indo bem.",
     "resumen": "Com as dívidas sob controle e vontade de ter tranquilidade, o caminho é claro. Só falta pôr em prática.",
     "fortaleza": "Colocar a tranquilidade antes do crescimento quando você tem dívidas é a decisão certa.",
     "riesgo": "Sem um plano de pagamento, as dívidas que hoje estão sob controle podem virar problema.",
     "primer_paso": "Este mês, coloque um valor extra fixo na menor dívida para quitar antes do prazo."
    },
    "libertad": {
     "score": 43,
     "titulo": "Liberdade com plano é possível.",
     "resumen": "Apertado, com dívidas controladas e sonhando com liberdade. O caminho existe, se você for por partes.",
     "fortaleza": "Manter a liberdade como meta enquanto você cuida das dívidas mostra maturidade.",
     "riesgo": "A liberdade financeira pede estabilidade primeiro. Sem ela, o sonho fica mais longe em vez de mais perto.",
     "primer_paso": "Este mês, defina o que liberdade financeira significa para você. Um número concreto."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 50,
     "titulo": "Quase pronto para o grande passo.",
     "resumen": "Apertado, com uma dívida pequena e o sonho da casa própria. Quite essa dívida e comece a guardar com força.",
     "fortaleza": "Ficar com uma única dívida pequena e ainda chegar ao fim do mês é uma conquista real.",
     "riesgo": "Se você não quitar essa dívida logo, ela pode se arrastar e atrasar em anos o que você guarda.",
     "primer_paso": "Calcule quanto tempo você ganha se colocar um valor extra nessa dívida este mês."
    },
    "emprender": {
     "score": 52,
     "titulo": "A um passo do início.",
     "resumen": "Uma dívida pequena e vontade de empreender. Quite primeiro e você terá o cenário ideal para começar.",
     "fortaleza": "Quase sem dívidas e querendo empreender, você está onde muitos empreendedores gostariam de estar.",
     "riesgo": "A pressa pode levar você a empreender antes de quitar essa dívida. Não faça isso.",
     "primer_paso": "Defina uma data para quitar a dívida e outra para lançar o negócio."
    },
    "tranquilidad": {
     "score": 54,
     "titulo": "A tranquilidade está logo ali.",
     "resumen": "Com uma dívida pequena e em busca de tranquilidade, você está muito perto. Mais alguns meses de disciplina e chega lá.",
     "fortaleza": "Ter reduzido tudo a uma dívida pequena é resultado de trabalho real. Não acontece por acaso.",
     "riesgo": "Comemorar antes de ter o fundo de emergência pode deixar você exposto ao primeiro imprevisto.",
     "primer_paso": "Quando quitar a dívida, passe a colocar esse mesmo valor todo mês no fundo de emergência."
    },
    "libertad": {
     "score": 51,
     "titulo": "A um passo de ficar completamente livre.",
     "resumen": "Uma dívida pequena e a meta de liberdade financeira. O cenário é muito bom. Só falta pôr em prática.",
     "fortaleza": "Ter a liberdade como meta, quase sem dívidas, é a atitude certa.",
     "riesgo": "A liberdade financeira de verdade pede renda crescente e nenhuma dívida. As duas coisas ao mesmo tempo.",
     "primer_paso": "Este mês, pesquise como aumentar sua renda em pelo menos 10% nos próximos 3 meses."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 55,
     "titulo": "Apertado, mas sem dívidas. Um bom ponto de partida.",
     "resumen": "Você chega ao fim do mês sem dívidas. Muita gente não consegue isso. Agora é hora de ajustar.",
     "fortaleza": "Viver no aperto sem se endividar exige disciplina de verdade.",
     "riesgo": "Sem guardar todo mês, a casa própria pode parecer sempre distante. O tempo joga contra você.",
     "primer_paso": "Este mês, calcule quanto precisa poupar por mês para a entrada de uma casa em 2 anos."
    },
    "emprender": {
     "score": 57,
     "titulo": "Sem dívidas para começar algo seu.",
     "resumen": "Apertado, mas sem dívidas e com vontade de empreender. A combinação certa para começar algo real.",
     "fortaleza": "Sem dívidas você tem liberdade de movimento. Pode assumir um risco calculado sem que tudo venha abaixo.",
     "riesgo": "Para quem empreende com a renda apertada, o negócio precisa dar retorno rápido. Tenha isso claro.",
     "primer_paso": "Este mês, valide sua ideia de negócio com 5 pessoas reais. Se 3 pagariam por ela, você tem algo."
    },
    "tranquilidad": {
     "score": 58,
     "titulo": "Tranquilidade ao alcance: só falta o fundo.",
     "resumen": "Sem dívidas e chegando ao fim do mês, a tranquilidade que você busca depende de um único passo.",
     "fortaleza": "Chegar ao fim do mês sem dívidas já é meia tranquilidade. Você está no meio do caminho e talvez nem saiba.",
     "riesgo": "Sem o fundo, um mês de imprevistos pode obrigar você a se endividar e voltar à estaca zero.",
     "primer_paso": "Este mês, comece a guardar 5% da sua renda em um lugar separado. Mesmo que seja pouco."
    },
    "libertad": {
     "score": 56,
     "titulo": "Sem dívidas e sonhando, a base já existe.",
     "resumen": "Apertado, mas sem dívidas e com a liberdade como meta. Você está construindo em terreno firme.",
     "fortaleza": "Para quem não tem dívidas, a liberdade financeira está mais perto do que a maioria imagina.",
     "riesgo": "A renda apertada limita a velocidade de crescimento. Vale pensar em como aumentar essa renda.",
     "primer_paso": "Este mês, procure uma renda extra, mesmo pequena, que dê para começar sem investir."
    }
   }
  },
  "estable": {
   "deudas_criticas": {
    "casa": {
     "score": 45,
     "titulo": "Estável, mas com um peso para tirar das costas.",
     "resumen": "Você paga as contas, mas as dívidas pesam. A estabilidade é um bom ponto de apoio.",
     "fortaleza": "Manter a estabilidade com dívidas que sufocam exige muita resistência. Isso mostra sua capacidade.",
     "riesgo": "A estabilidade pode dar uma falsa sensação de tranquilidade enquanto as dívidas com juros crescem sozinhas.",
     "primer_paso": "Este mês, identifique a dívida com maior taxa de juros e calcule quanto ela custa por mês enquanto você não paga."
    },
    "emprender": {
     "score": 43,
     "titulo": "Estabilidade, dívidas e um sonho: uma coisa de cada vez.",
     "resumen": "Você tem estabilidade e quer empreender, mas as dívidas pesam. Primeiro as dívidas.",
     "fortaleza": "Manter a estabilidade com dívidas pesadas já é uma conquista. Não é pouca coisa.",
     "riesgo": "Empreender com dívidas que sufocam pode derrubar até a estabilidade que você já conquistou.",
     "primer_paso": "Calcule quanto tempo precisa para colocar as dívidas sob controle. Esse é seu primeiro prazo."
    },
    "tranquilidad": {
     "score": 46,
     "titulo": "Para ter tranquilidade, é preciso atacar as dívidas.",
     "resumen": "Estável, mas com dívidas que sufocam e em busca de tranquilidade. O jeito é atacar as dívidas de frente.",
     "fortaleza": "Reconhecer que as dívidas são o principal obstáculo para sua tranquilidade já é metade do caminho.",
     "riesgo": "Ignorar as dívidas esperando que melhorem sozinhas só aumenta a distância da tranquilidade.",
     "primer_paso": "Este mês, ligue para seus credores e renegocie as condições. Não espere que eles liguem."
    },
    "libertad": {
     "score": 44,
     "titulo": "A liberdade passa primeiro pelas dívidas.",
     "resumen": "Estável com dívidas que pesam e sonhando com liberdade. O caminho existe, mas é preciso ir por partes.",
     "fortaleza": "Manter a estabilidade e o sonho de liberdade com dívidas pesadas mostra que você não perdeu o rumo.",
     "riesgo": "Se você não atacar as dívidas de frente, a liberdade financeira pode demorar décadas.",
     "primer_paso": "Este mês, monte um plano para atacar as dívidas: da que tem os juros mais altos à que tem os mais baixos."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 58,
     "titulo": "Bem encaminhado, com um ajuste final.",
     "resumen": "Estável, com as dívidas sob controle e o sonho da casa própria. Quite as dívidas e juntar para a casa vira realidade.",
     "fortaleza": "Cuidar das dívidas, pagar as contas e manter a estabilidade é uma habilidade e tanto.",
     "riesgo": "Poupar para a casa enquanto paga dívidas divide o esforço. Rende mais atacar as dívidas primeiro.",
     "primer_paso": "Calcule em quanto tempo quita todas as dívidas se der prioridade a elas antes de juntar para a casa."
    },
    "emprender": {
     "score": 60,
     "titulo": "Estável com plano, quase pronto.",
     "resumen": "Estabilidade, dívidas sob controle e vontade de empreender. Quite as dívidas e você terá o cenário ideal.",
     "fortaleza": "Querer empreender com estabilidade e com as dívidas sob controle é o jeito certo de começar.",
     "riesgo": "Empreender enquanto paga dívidas divide o capital disponível. Um dos dois vai sofrer.",
     "primer_paso": "Este mês, compare: quando daria para empreender quitando as dívidas primeiro, e quanto sobraria se começasse agora?"
    },
    "tranquilidad": {
     "score": 62,
     "titulo": "A tranquilidade está perto. Falta o último passo.",
     "resumen": "Estável, com as dívidas sob controle e em busca de tranquilidade. Um plano de 6 meses pode mudar tudo.",
     "fortaleza": "Buscar tranquilidade quando a situação já é estável é construir sobre o que funciona.",
     "riesgo": "As dívidas que hoje estão sob controle podem pesar se a situação mudar. Vale quitar.",
     "primer_paso": "Este mês, acelere o pagamento da menor dívida. Quitar a primeira dá um ânimo enorme."
    },
    "libertad": {
     "score": 59,
     "titulo": "Estável e com visão, bem posicionado.",
     "resumen": "Estabilidade, dívidas controladas e a liberdade como meta. O mapa está claro e o caminho também.",
     "fortaleza": "É muito mais fácil chegar à liberdade financeira partindo da estabilidade do que do caos.",
     "riesgo": "Mesmo sob controle, as dívidas atrasam o dinheiro que você precisa juntar para ter liberdade.",
     "primer_paso": "Este mês, defina em que ordem atacar as dívidas e quando vai ficar livre delas."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 63,
     "titulo": "Muito perto do próximo nível.",
     "resumen": "Estável, quase sem dívidas e com o sonho da casa própria. Quite a dívida pequena e comece a guardar com toda a força.",
     "fortaleza": "Ter estabilidade e só uma dívida pequena é resultado de um bom caminho.",
     "riesgo": "Se você não quitar essa dívida logo, ela pode se arrastar e tirar o que você conseguiria guardar.",
     "primer_paso": "Este mês, calcule quanto tempo você ganha se colocar um valor extra nessa dívida."
    },
    "emprender": {
     "score": 65,
     "titulo": "Pronto para o próximo capítulo.",
     "resumen": "Estável, com dívida mínima e vontade de empreender. Você está a um passo do cenário ideal para começar.",
     "fortaleza": "Uma única dívida pequena com estabilidade financeira é o ponto de partida perfeito para empreender.",
     "riesgo": "A pressa pode levar você a empreender antes de quitar essa dívida. Vale a pena esperar um pouco.",
     "primer_paso": "Quite a dívida pequena primeiro. Depois, defina a data de abertura do negócio."
    },
    "tranquilidad": {
     "score": 66,
     "titulo": "Falta pouco para a tranquilidade.",
     "resumen": "Estável, quase sem dívidas e em busca de tranquilidade. Você está muito perto de conseguir.",
     "fortaleza": "Ter chegado até aqui mostra que, quando você decide, cumpre.",
     "riesgo": "Relaxar antes de completar o fundo de emergência pode deixar um ponto fraco escondido.",
     "primer_paso": "Quite a dívida pequena e no mês seguinte comece o fundo de emergência com o mesmo valor."
    },
    "libertad": {
     "score": 64,
     "titulo": "A um passo de ficar completamente livre.",
     "resumen": "Estável, quase sem dívidas e com a liberdade como meta. O cenário é excelente. Só falta o último passo.",
     "fortaleza": "Estar quase sem dívidas e pensar em liberdade financeira é a atitude de quem chega lá.",
     "riesgo": "A liberdade de verdade pede dívidas que acabem e uma renda que cresça.",
     "primer_paso": "Este mês, pesquise como investir, depois de quitar a dívida, o valor que hoje vai para a parcela."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 68,
     "titulo": "Estável e sem dívidas: o momento é agora.",
     "resumen": "Você paga as contas, não tem dívidas e quer a casa própria. É o melhor momento para guardar dinheiro.",
     "fortaleza": "A estabilidade sem dívidas é a plataforma perfeita para construir patrimônio. Poucos chegam até aqui.",
     "riesgo": "Se você não acelerar agora, que a situação ajuda, o tempo pode jogar contra você.",
     "primer_paso": "Este mês, abra uma conta exclusiva para a casa e faça o primeiro depósito, mesmo que simbólico."
    },
    "emprender": {
     "score": 70,
     "titulo": "O momento ideal para começar.",
     "resumen": "Estável, sem dívidas e querendo empreender. Dificilmente você vai ter um cenário melhor do que este.",
     "fortaleza": "Empreender com estabilidade e sem dívidas aumenta muito as chances de dar certo.",
     "riesgo": "O conforto da estabilidade pode frear o primeiro passo. Não espere o momento perfeito para fazer o possível.",
     "primer_paso": "Este mês, defina a data de abertura do seu negócio. Uma data real no calendário."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "A tranquilidade já é sua, só falta garantir.",
     "resumen": "Estável, sem dívidas e em busca de tranquilidade. Você está muito perto: só falta o fundo de emergência.",
     "fortaleza": "Ter estabilidade, não ter dívidas e saber que o que você quer é tranquilidade é sabedoria.",
     "riesgo": "Sem fundo de emergência, a tranquilidade depende de nada dar errado. E algo sempre dá.",
     "primer_paso": "Este mês, calcule 3 meses dos seus gastos básicos. Esse número é a meta do seu fundo de emergência."
    },
    "libertad": {
     "score": 69,
     "titulo": "Estável hoje, livre amanhã. O caminho existe.",
     "resumen": "Estabilidade, nenhuma dívida e a liberdade como meta. A base está construída. Agora é acelerar.",
     "fortaleza": "Ter estabilidade sem dívidas já é meia liberdade. Você está construindo em terreno firme.",
     "riesgo": "A liberdade financeira completa pede investimentos que gerem renda. A estabilidade sozinha não basta.",
     "primer_paso": "Este mês, pesquise um investimento simples e de baixo risco para começar."
    }
   }
  },
  "creciendo": {
   "deudas_criticas": {
    "casa": {
     "score": 52,
     "titulo": "Crescendo apesar de tudo. Respeito!",
     "resumen": "Você guarda e investe mesmo com dívidas que sufocam. É uma força pouco comum.",
     "fortaleza": "Crescer com dívidas pesadas nas costas é algo que pouquíssima gente consegue.",
     "riesgo": "Dívidas com juros altos podem crescer mais rápido do que o seu dinheiro guardado. Vale olhar os números.",
     "primer_paso": "Este mês, compare os juros das suas dívidas com o rendimento do que você guarda. O resultado mostra o que atacar primeiro."
    },
    "emprender": {
     "score": 50,
     "titulo": "Capacidade de crescer, agora com organização.",
     "resumen": "Se você cresce com dívidas pesadas, imagine o que pode fazer sem elas. O potencial é real e enorme.",
     "fortaleza": "Crescer com dívidas que sufocam mostra que você tem jeito para os negócios.",
     "riesgo": "Empreender com dívidas pesadas pode abalar até o que você já conquistou.",
     "primer_paso": "Este mês, calcule quanto capital liberaria por mês se resolvesse as dívidas. Esse número define sua prioridade."
    },
    "tranquilidad": {
     "score": 53,
     "titulo": "Você cresce, mas as dívidas tiram sua paz.",
     "resumen": "Seu dinheiro cresce, mas as dívidas sufocam e você quer tranquilidade. A solução é focar nas dívidas.",
     "fortaleza": "Buscar tranquilidade quando o dinheiro cresce, mas as dívidas pesam, é pura sabedoria.",
     "riesgo": "Crescer e ignorar as dívidas pesadas é como correr com uma mochila cheia. Cedo ou tarde pesa.",
     "primer_paso": "Este mês, use tudo o que você guardaria a mais para atacar a dívida com os juros mais altos."
    },
    "libertad": {
     "score": 51,
     "titulo": "Potencial de liberdade. Primeiro, as dívidas.",
     "resumen": "Seu dinheiro cresce, as dívidas pesam e você sonha com liberdade. O potencial é enorme, mas é preciso ir por partes.",
     "fortaleza": "Crescer com dívidas pesadas e visão de liberdade financeira mostra resistência e ambição.",
     "riesgo": "Para ter liberdade financeira, primeiro é preciso vencer as dívidas com juros altos. Elas são o inimigo número um.",
     "primer_paso": "Este mês, monte um plano de 6 meses para atacar as dívidas, com data para começar e data para zerar."
    }
   },
   "deudas_manejables": {
    "casa": {
     "score": 68,
     "titulo": "Crescendo com dívidas, quase perfeito.",
     "resumen": "Você guarda, investe, tem as dívidas sob controle e quer a casa própria. Quitando as dívidas, o cenário fica excelente.",
     "fortaleza": "Crescer enquanto cuida das dívidas mostra que você sabe administrar.",
     "riesgo": "Mesmo sob controle, as dívidas atrasam o que você junta para a casa própria.",
     "primer_paso": "Calcule se é melhor acelerar o pagamento das dívidas ou aumentar a poupança para a casa. Faça as contas."
    },
    "emprender": {
     "score": 70,
     "titulo": "Crescendo e quase pronto para empreender.",
     "resumen": "Crescer, ter as dívidas sob controle e querer empreender é uma combinação muito forte. Falta só um ajuste.",
     "fortaleza": "Empreender com o dinheiro crescendo e as dívidas sob controle é um ponto de partida privilegiado.",
     "riesgo": "As dívidas levam dinheiro que poderia ir para o negócio. Calcule bem quanto pode colocar em cada coisa.",
     "primer_paso": "Este mês, faça o plano financeiro do negócio e inclua o que as dívidas tiram do dinheiro disponível."
    },
    "tranquilidad": {
     "score": 72,
     "titulo": "Crescendo em direção à tranquilidade total.",
     "resumen": "Seu dinheiro cresce, as dívidas estão controladas e você quer tranquilidade. Você está muito perto do objetivo.",
     "fortaleza": "Crescer, cuidar das dívidas e buscar tranquilidade: você está fazendo as três coisas ao mesmo tempo.",
     "riesgo": "A tranquilidade de verdade chega quando as dívidas acabam. É o último passo que falta.",
     "primer_paso": "Este mês, calcule em que data você fica livre das dívidas se der prioridade a elas."
    },
    "libertad": {
     "score": 69,
     "titulo": "Crescendo rumo à liberdade, em ótima posição.",
     "resumen": "Seu dinheiro cresce, as dívidas estão sob controle e você sonha com liberdade. O mapa está claro e o caminho também.",
     "fortaleza": "Crescer com a liberdade em vista é a atitude certa.",
     "riesgo": "Mesmo sob controle, as dívidas atrasam a liberdade. Quitar acelera tudo.",
     "primer_paso": "Este mês, monte um calendário: a data para zerar as dívidas e a data do primeiro investimento."
    }
   },
   "deuda_chica": {
    "casa": {
     "score": 74,
     "titulo": "A uma dívida do cenário ideal.",
     "resumen": "Crescendo, com uma dívida mínima e o sonho da casa própria. Quite essa dívida e o cenário fica praticamente perfeito.",
     "fortaleza": "Crescer com só uma dívida pequena é resultado de um trabalho muito bem feito.",
     "riesgo": "Essa dívida pequena pode esperar, mas quanto antes você quitar, mais cedo tudo o que guarda vai para a casa.",
     "primer_paso": "Este mês, calcule se vale mais a pena quitar a dívida de uma vez ou continuar com as parcelas."
    },
    "emprender": {
     "score": 76,
     "titulo": "Quase no ponto ideal para começar.",
     "resumen": "Crescendo, com uma dívida mínima e vontade de empreender. Quite essa dívida e você terá o cenário perfeito.",
     "fortaleza": "Uma única dívida pequena com o dinheiro crescendo e vontade de empreender é uma combinação vencedora.",
     "riesgo": "A pressa de empreender pode fazer você ignorar essa dívida. Não faça isso.",
     "primer_paso": "Defina as datas: em X semanas quito a dívida, em Y semanas abro o negócio."
    },
    "tranquilidad": {
     "score": 77,
     "titulo": "A tranquilidade já é quase sua.",
     "resumen": "Crescendo, com uma dívida mínima e em busca de tranquilidade. Você está muito perto do que procura.",
     "fortaleza": "Crescer e ter só uma dívida pequena mostra que você cumpre o que planeja.",
     "riesgo": "Relaxar antes de quitar essa dívida pequena e ter o fundo completo seria o único erro possível.",
     "primer_paso": "Este mês, quite a dívida de uma vez, se puder, e no mês seguinte comece o fundo de emergência."
    },
    "libertad": {
     "score": 75,
     "titulo": "A um passo da liberdade financeira.",
     "resumen": "Crescendo, quase sem dívidas e com a liberdade como meta. Você está literalmente a um passo do cenário ideal.",
     "fortaleza": "Crescer quase sem dívidas e com a liberdade em vista é a atitude de quem chega lá.",
     "riesgo": "O único risco é não aproveitar este bom momento com um investimento concreto.",
     "primer_paso": "Este mês, pesquise qual pode ser seu primeiro investimento com o que você já tem guardado."
    }
   },
   "sin_deudas": {
    "casa": {
     "score": 82,
     "titulo": "Crescendo e sem dívidas: o momento é agora.",
     "resumen": "Você guarda dinheiro, não tem dívidas e quer a casa própria. É o melhor cenário possível. Só falta pôr em prática.",
     "fortaleza": "Crescer financeiramente sem dívidas é o resultado de decisões consistentes. Você já sabe o que funciona.",
     "riesgo": "Sem um plano específico para a casa, o dinheiro guardado pode ir para outras coisas. Você precisa de um objetivo fixo.",
     "primer_paso": "Este mês, abra uma conta exclusiva para a casa e calcule a data em que pode comprar."
    },
    "emprender": {
     "score": 85,
     "titulo": "Pronto para o próximo nível.",
     "resumen": "Crescendo sem dívidas e com vontade de empreender. Este é o cenário ideal. A pergunta é quando, não se.",
     "fortaleza": "Empreender com o dinheiro crescendo e sem dívidas aumenta muito as chances de dar certo.",
     "riesgo": "Em um bom momento, o excesso de confiança pode fazer você planejar mal. O plano sempre importa.",
     "primer_paso": "Este mês, defina a data de abertura, a versão mais simples do produto e quem será o primeiro cliente."
    },
    "tranquilidad": {
     "score": 84,
     "titulo": "Crescendo e em paz: objetivo cumprido.",
     "resumen": "Você guarda dinheiro, não tem dívidas e busca tranquilidade. Você provavelmente já tem mais do que percebe.",
     "fortaleza": "Crescer sem dívidas buscando tranquilidade é a combinação mais sólida que existe em finanças pessoais.",
     "riesgo": "A tranquilidade de verdade pede um fundo de emergência sólido, além do que você guarda todo mês.",
     "primer_paso": "Este mês, verifique se tem pelo menos 3 meses de gastos guardados em um lugar separado."
    },
    "libertad": {
     "score": 83,
     "titulo": "A caminho da liberdade financeira.",
     "resumen": "Crescendo, sem dívidas e com a liberdade como meta. Você está exatamente onde precisa estar para chegar lá.",
     "fortaleza": "Com o dinheiro crescendo e sem dívidas, a liberdade financeira não é um sonho, é um plano com data.",
     "riesgo": "A liberdade pede renda passiva ou investimentos que trabalhem por você. Só guardar não basta.",
     "primer_paso": "Este mês, pesquise qual pode ser seu primeiro investimento com o que você já tem guardado."
    }
   }
  }
 }
};
export function diagnostico(r, lang) {
  return DIAG[lang][r.situacion][r.deuda][r.meta];
}
