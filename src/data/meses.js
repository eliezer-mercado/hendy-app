// Un tema por mes, con 4 lecciones. Aparece solo el día 1 de su mes. Los números van de 101 en adelante para no chocar con las 21 de base.
export const TEMAS = [
 {
  mes: "2027-01",
  es: "Salir de las deudas de las fiestas",
  pt: "Sair das dívidas das festas",
  lecciones: [
   {
    id: 101,
    es: {
     titulo: "Lo que dejaron las fiestas", cat: "Deudas",
     gancho: "Enero pesa menos cuando sabés el número exacto.",
     cuerpo: "Las fiestas se terminan de pagar en enero: la tarjeta, las cuotas de los regalos, el fiado del asado y lo que te prestó un primo.\n\nPor separado parecen poca cosa. Por eso conviene verlas en una sola lista, con tres datos: a quién le debés, cuánto y cuándo vence.\n\nNo es para retarte. Una deuda con monto y fecha se puede planear. Una que te da vueltas en la cabeza, no.\n\nAnotá también lo que le debés a tu familia. Que no te cobren interés no quiere decir que no lo estén esperando.",
     dato: "Tarjeta G 800.000, cuotas G 350.000, fiado G 200.000 y un primo G 150.000: son G 1.500.000.",
     accion: "Este mes cargá en Plan, Deudas, todo lo que quedó de las fiestas. Hasta lo más chico.",
     quiz: { p: "¿Qué tres datos necesitás de cada deuda?", o: ["A quién le debés, cuánto y cuándo vence", "En qué lo gastaste, cuándo y con quién", "Solo el total, más o menos"], r: 0, e: "Con esos tres datos ya podés decidir cuál pagar primero." },
    },
    pt: {
     titulo: "O que as festas deixaram", cat: "Dívidas",
     gancho: "Janeiro pesa menos quando você sabe o número exato.",
     cuerpo: "As festas terminam de ser pagas em janeiro: o cartão, as parcelas dos presentes, o fiado do churrasco e o que um primo emprestou.\n\nSeparadas parecem pouca coisa. Por isso vale ver tudo em uma lista só, com três informações: para quem você deve, quanto e quando vence.\n\nNão é para se culpar. Uma dívida com valor e data dá para planejar. Uma que fica só rodando na cabeça, não.\n\nAnote também o que deve à família. Não cobrar juros não quer dizer que não estejam contando com ele.",
     dato: "Cartão R$ 800, parcelas R$ 350, fiado R$ 200 e um primo R$ 150: são R$ 1.500.",
     accion: "Este mês, cadastre em Plano, Dívidas, tudo o que sobrou das festas. Até o menor valor.",
     quiz: { p: "Quais três informações você precisa ter de cada dívida?", o: ["Para quem deve, quanto e quando vence", "Com o que gastou, quando e com quem", "Só o total, mais ou menos"], r: 0, e: "Com essas três informações, você já consegue decidir qual pagar primeiro." },
    },
   },
   {
    id: 102,
    es: {
     titulo: "Cuál pagar primero", cat: "Deudas",
     gancho: "Repartir un poquito a cada una es la forma más lenta de salir.",
     cuerpo: "Con la lista hecha, dan ganas de ponerle un poco a cada deuda. El problema es que así todas siguen vivas y las que cobran interés siguen sumando.\n\nFunciona mejor pagar el mínimo de todas y mandar lo que te sobra a una sola. Hay dos formas de elegirla.\n\nLa más cara: la que tiene el interés más alto, muchas veces la tarjeta. Es la forma en que perdés menos plata.\n\nLa más chica: la terminás rápido y eso te da ganas de seguir, aunque puede salirte un poco más en intereses.\n\nSi una cobra mucho más interés que las otras, empezá por esa.",
     dato: "G 1.000.000 al 4% mensual genera G 40.000 de interés por mes. Al 2%, G 20.000. Debés lo mismo, pero una te cuesta el doble.",
     accion: "Este mes elegí una sola deuda para atacar y pagá el mínimo de las demás. En Plan, Deudas, podés comparar los dos caminos.",
     quiz: { p: "Debés una tarjeta al 4% mensual y un préstamo al 2%. Te sobran G 200.000. ¿Dónde los ponés para perder menos?", o: ["La mitad en cada una", "Todo en el préstamo", "Todo en la tarjeta"], r: 2, e: "Lo que bajás de la tarjeta te ahorra el doble de interés que lo que bajás del préstamo." },
    },
    pt: {
     titulo: "Qual pagar primeiro", cat: "Dívidas",
     gancho: "Dividir um pouquinho para cada uma é o jeito mais lento de sair.",
     cuerpo: "Com a lista pronta, dá vontade de pôr um pouco em cada dívida. O problema é que assim todas continuam vivas e as que cobram juros continuam crescendo.\n\nFunciona melhor pagar o mínimo de todas e mandar o que sobra para uma só. Há dois jeitos de escolher.\n\nA mais cara: a que tem os juros mais altos, muitas vezes o cartão. É o jeito em que você perde menos dinheiro.\n\nA menor: você termina rápido e isso dá vontade de seguir, embora possa sair um pouco mais em juros.\n\nSe uma cobra muito mais juros que as outras, comece por ela.",
     dato: "R$ 1.000 a 4% ao mês geram R$ 40 de juros por mês. A 2%, R$ 20. A dívida é igual, mas uma custa o dobro.",
     accion: "Este mês, escolha uma única dívida para atacar e pague o mínimo das outras. Em Plano, Dívidas, você pode comparar os dois caminhos.",
     quiz: { p: "Você deve um cartão a 4% ao mês e um empréstimo a 2%. Sobram R$ 200. Onde colocar para perder menos?", o: ["Metade em cada um", "Tudo no empréstimo", "Tudo no cartão"], r: 2, e: "O que você abate do cartão economiza o dobro de juros do que abate do empréstimo." },
    },
   },
   {
    id: 103,
    es: {
     titulo: "Hablá antes de atrasarte", cat: "Deudas",
     gancho: "El que avisa antes negocia. El que desaparece, paga más.",
     cuerpo: "Si ya sabés que este mes no llegás a una cuota, avisá antes del vencimiento. Es más fácil conseguir un arreglo así que aparecer tres meses tarde.\n\nAndá con una propuesta que puedas cumplir: «Este mes puedo pagar esta parte, y el resto en dos pagos».\n\nPreguntá tres cosas: cuánto terminás pagando en total, qué pasa con la mora y si te lo dan por escrito.\n\nCuidado con aceptar solo porque baja la cuota. A veces baja porque vas a pagar muchos meses más.",
     dato: "Debés G 1.200.000. En 6 cuotas de G 230.000 pagás G 1.380.000. En 12 cuotas de G 135.000 pagás G 1.620.000. La cuota baja y el total sube.",
     accion: "Este mes hablá con el acreedor que más te preocupa, antes de que venza, y pedí el arreglo por escrito.",
     quiz: { p: "Te ofrecen bajar la cuota casi a la mitad. ¿Qué preguntás antes de aceptar?", o: ["Qué día puedo ir a firmar", "Cuánto pago en total", "Si la oferta es para todos"], r: 1, e: "Una cuota más baja puede esconder muchos meses más y bastante más interés." },
    },
    pt: {
     titulo: "Fale antes de atrasar", cat: "Dívidas",
     gancho: "Quem avisa antes negocia. Quem some paga mais.",
     cuerpo: "Se você já sabe que este mês não vai dar para uma parcela, avise antes do vencimento. É mais fácil conseguir um acordo assim do que aparecer três meses depois.\n\nVá com uma proposta que dê para cumprir: «Este mês posso pagar esta parte, e o resto em duas vezes».\n\nPergunte três coisas: quanto vai pagar no total, o que acontece com a multa por atraso e se colocam por escrito.\n\nCuidado ao aceitar só porque a parcela diminui. Às vezes ela diminui porque você vai pagar muitos meses a mais.",
     dato: "Você deve R$ 1.200. Em 6 parcelas de R$ 230 paga R$ 1.380. Em 12 parcelas de R$ 135 paga R$ 1.620. A parcela desce e o total sobe.",
     accion: "Este mês, fale com o credor que mais preocupa você, antes do vencimento, e peça o acordo por escrito.",
     quiz: { p: "Oferecem baixar a parcela quase pela metade. O que você pergunta antes de aceitar?", o: ["Que dia posso ir assinar", "Quanto pago no total", "Se a oferta é para todos"], r: 1, e: "Uma parcela menor pode esconder muitos meses a mais e bem mais juros." },
    },
   },
   {
    id: 104,
    es: {
     titulo: "Que diciembre no te agarre de nuevo", cat: "Ahorro",
     gancho: "Las fiestas caen siempre en la misma fecha. No son un imprevisto.",
     cuerpo: "Todos los años pasa lo mismo: llega diciembre y sale plata de donde no hay.\n\nCalculá cuánto gastaste esta vez entre comida, regalos y salidas. Dividilo por los 11 meses que van de enero a noviembre. Eso es lo que tendrías que separar por mes.\n\nSi todavía estás pagando deudas caras, terminá primero con esas y arrancá con un monto chico. Lo que importa es que la plata de las fiestas tenga su lugar desde ahora.\n\nAsí el aguinaldo te queda para algo tuyo, y no para tapar agujeros.",
     dato: "Si gastaste G 1.650.000, separando G 150.000 por mes de enero a noviembre llegás a diciembre con todo.",
     accion: "Este mes creá en Tataí una meta que se llame Fiestas, con fecha 1 de diciembre.",
     quiz: { p: "Gastaste G 1.100.000 en las fiestas. ¿Cuánto separás por mes, de enero a noviembre, para no endeudarte la próxima?", o: ["G 50.000", "G 100.000", "G 200.000"], r: 1, e: "G 1.100.000 dividido en 11 meses son G 100.000." },
    },
    pt: {
     titulo: "Que dezembro não pegue você de novo", cat: "Poupança",
     gancho: "As festas caem sempre na mesma data. Não são um imprevisto.",
     cuerpo: "Todo ano é igual: chega dezembro e sai dinheiro de onde não tem.\n\nCalcule quanto gastou desta vez com comida, presentes e saídas. Divida pelos 11 meses que vão de janeiro a novembro. É isso que você teria que separar por mês.\n\nSe ainda está pagando dívidas caras, termine essas primeiro e comece com um valor pequeno. O que importa é que o dinheiro das festas tenha seu lugar desde já.\n\nAssim o 13º fica para algo seu, e não para tapar buraco.",
     dato: "Se você gastou R$ 1.650, separando R$ 150 por mês de janeiro a novembro chega a dezembro com tudo.",
     accion: "Este mês, crie no Tataí uma meta chamada Festas, com data de 1º de dezembro.",
     quiz: { p: "Você gastou R$ 1.100 nas festas. Quanto separa por mês, de janeiro a novembro, para não se endividar na próxima?", o: ["R$ 50", "R$ 100", "R$ 200"], r: 1, e: "R$ 1.100 divididos em 11 meses são R$ 100." },
    },
   },
  ],
 },
 {
  "mes": "2027-02",
  "es": "La vuelta a clases sin endeudarte",
  "pt": "Volta às aulas sem se endividar",
  "lecciones": [
   {
    "id": 201,
    "es": {
     "titulo": "Cuánto cuesta de verdad empezar el año",
     "cat": "Básicos",
     "gancho": "La matrícula es lo que se ve. Lo demás aparece después.",
     "cuerpo": "Cuando pensás en la vuelta a clases, pensás en la matrícula y los útiles. Falta sumar el uniforme, el calzado, el transporte, la merienda y la cuota de todos los meses.\n\nHacé dos listas. En una poné lo que pagás una sola vez: matrícula, útiles, uniforme. En la otra, lo que vuelve cada mes: cuota, transporte, merienda.\n\nLa segunda parece más chica y por eso se olvida, pero se repite todo el año.\n\nSirve igual si el que estudia sos vos: facultad, instituto o un curso corto.",
     "dato": "Una vez: matrícula G 400.000, útiles G 250.000 y uniforme G 350.000, son G 1.000.000. Por mes: cuota G 300.000, transporte G 250.000 y merienda G 350.000, son G 900.000. En 10 meses, G 9.000.000.",
     "accion": "Este mes hacé las dos listas y cargá en Plan, Fijos, lo que se repite cada mes.",
     "quiz": {
      "p": "¿Cuál de estos gastos vuelve todos los meses?",
      "o": [
       "El uniforme nuevo",
       "La matrícula",
       "El transporte para ir a clases"
      ],
      "r": 2,
      "e": "El transporte se repite todo el año. La matrícula y el uniforme se pagan una vez."
     }
    },
    "pt": {
     "titulo": "Quanto custa de verdade começar o ano",
     "cat": "Básicos",
     "gancho": "A matrícula é o que se vê. O resto aparece depois.",
     "cuerpo": "Quando você pensa na volta às aulas, pensa na matrícula e no material. Falta somar o uniforme, o calçado, o transporte, o lanche e a mensalidade.\n\nFaça duas listas. Em uma, coloque o que paga uma vez só: matrícula, material, uniforme. Na outra, o que volta todo mês: mensalidade, transporte, lanche.\n\nA segunda parece menor e por isso é esquecida, mas se repete o ano todo.\n\nVale também se quem estuda é você: faculdade, curso técnico ou um curso rápido.",
     "dato": "Uma vez: matrícula R$ 400, material R$ 250 e uniforme R$ 350, são R$ 1.000. Por mês: mensalidade R$ 300, transporte R$ 250 e lanche R$ 350, são R$ 900. Em 10 meses, R$ 9.000.",
     "accion": "Este mês, faça as duas listas e cadastre em Plano, Fixos, o que se repete todo mês.",
     "quiz": {
      "p": "Qual destes gastos volta todo mês?",
      "o": [
       "O uniforme novo",
       "A matrícula",
       "O transporte para ir às aulas"
      ],
      "r": 2,
      "e": "O transporte se repete o ano todo. A matrícula e o uniforme são pagos uma vez."
     }
    }
   },
   {
    "id": 202,
    "es": {
     "titulo": "Qué comprar ahora y qué puede esperar",
     "cat": "Ahorro",
     "gancho": "Los útiles no se compran todos el mismo día.",
     "cuerpo": "La lista del colegio viene entera, pero no hace falta comprarla entera antes del primer día.\n\nSeparala en tres: lo que ya tenés en casa de otro año, lo que se usa la primera semana y lo que se va a usar más adelante. Revisá primero lo que tenés en casa.\n\nSi no sabés para cuándo es algo, preguntá en el colegio. Muchas cosas pueden esperar unas semanas, cuando ya pasó el apuro.\n\nY andá a la librería con la lista escrita y un monto máximo. Con los chicos al lado, la plata se va sola.",
     "dato": "Lista completa: G 450.000. En casa ya tenés G 90.000 y otros G 160.000 pueden esperar. Ahora gastás G 200.000.",
     "accion": "Este mes marcá en la lista lo que piden para la primera semana y comprá solo eso.",
     "quiz": {
      "p": "Tenés la lista de útiles en la mano. ¿Por dónde empezás?",
      "o": [
       "Compro todo junto, así ya está",
       "Reviso qué quedó del año pasado",
       "Busco primero la mochila nueva"
      ],
      "r": 1,
      "e": "Lo que ya tenés en casa es lo único que no te cuesta nada."
     }
    },
    "pt": {
     "titulo": "O que comprar agora e o que pode esperar",
     "cat": "Poupança",
     "gancho": "O material não se compra todo no mesmo dia.",
     "cuerpo": "A lista da escola vem inteira, mas não precisa comprar tudo antes do primeiro dia.\n\nSepare em três: o que você já tem em casa de outro ano, o que se usa na primeira semana e o que vai ser usado mais para a frente. Olhe primeiro o que tem em casa.\n\nSe não souber para quando é alguma coisa, pergunte na escola. Muita coisa pode esperar algumas semanas, quando a correria já passou.\n\nE vá à papelaria com a lista escrita e um valor máximo. Com as crianças do lado, o dinheiro some.",
     "dato": "Lista completa: R$ 450. Em casa você já tem R$ 90 e outros R$ 160 podem esperar. Agora gasta R$ 200.",
     "accion": "Este mês, marque na lista o que pedem para a primeira semana e compre só isso.",
     "quiz": {
      "p": "Você está com a lista de material na mão. Por onde começa?",
      "o": [
       "Compro tudo junto e pronto",
       "Olho o que sobrou do ano passado",
       "Procuro primeiro a mochila nova"
      ],
      "r": 1,
      "e": "O que você já tem em casa é a única coisa que não custa nada."
     }
    }
   },
   {
    "id": 203,
    "es": {
     "titulo": "Uniformes y útiles usados, sin vergüenza",
     "cat": "Ahorro",
     "gancho": "Los chicos crecen más rápido de lo que se gasta un uniforme.",
     "cuerpo": "Un uniforme en buen estado le puede servir a más de un chico. Con los libros y las mochilas pasa lo mismo.\n\nPreguntá en el grupo de padres, a tus primos o a los vecinos. Siempre hay alguien que quiere vender y no se anima a ofrecer.\n\nAntes de comprar, mirá las costuras, el cierre y el talle. Si es un libro, fijate que sea la edición que pide el colegio.\n\nHacelo también al revés: lo que ya no les queda a los tuyos, vendelo o cambialo por algo que necesites.",
     "dato": "Uniforme nuevo: G 350.000. Usado y en buen estado: G 150.000. Con dos hijos te ahorrás G 400.000.",
     "accion": "Este mes ofrecé en un grupo algo que en tu casa ya no usen y preguntá por algo que te haga falta.",
     "quiz": {
      "p": "Vas a comprar un libro usado. ¿Qué mirás primero?",
      "o": [
       "Que sea la edición que pide el colegio",
       "Que la tapa esté como nueva",
       "Que no tenga nombre escrito"
      ],
      "r": 0,
      "e": "Si no es la edición que piden, lo barato no te sirve."
     }
    },
    "pt": {
     "titulo": "Uniforme e material usados, sem vergonha",
     "cat": "Poupança",
     "gancho": "As crianças crescem mais rápido do que o uniforme se gasta.",
     "cuerpo": "Um uniforme em bom estado pode servir para mais de uma criança. Com os livros e as mochilas é igual.\n\nPergunte no grupo de pais, aos primos ou aos vizinhos. Sempre tem alguém que quer vender e não tem coragem de oferecer.\n\nAntes de comprar, olhe as costuras, o zíper e o tamanho. Se for um livro, veja se é a edição que a escola pede.\n\nFaça também o contrário: o que já não serve nos seus, venda ou troque por algo de que precise.",
     "dato": "Uniforme novo: R$ 350. Usado e em bom estado: R$ 150. Com dois filhos você economiza R$ 400.",
     "accion": "Este mês, ofereça em um grupo algo que na sua casa já não usam e pergunte por algo que esteja faltando.",
     "quiz": {
      "p": "Você vai comprar um livro usado. O que olha primeiro?",
      "o": [
       "Se é a edição que a escola pede",
       "Se a capa está como nova",
       "Se não tem nome escrito"
      ],
      "r": 0,
      "e": "Se não for a edição pedida, o barato não serve."
     }
    }
   },
   {
    "id": 204,
    "es": {
     "titulo": "Cuotas del colegio: cómo no atrasarte",
     "cat": "Deudas",
     "gancho": "La cuota tiene fecha. Se puede preparar.",
     "cuerpo": "La cuota vence todos los meses el mismo día. El problema empieza cuando se paga con lo que sobra, porque casi nunca sobra.\n\nSeparala el día que cobrás. Si cobrás por semana o por día, dividila: es más fácil guardar un poco cada vez que juntar todo al final.\n\nPreguntá tres cosas en la administración: si hay descuento por pagar antes, cuánto cobran por atraso y si pueden pasar el vencimiento para después de tu día de cobro.\n\nSi un mes no vas a llegar, avisá antes de que venza.",
     "dato": "Una cuota de G 300.000 son G 75.000 por semana, durante 4 semanas. Si el recargo es de G 20.000, atrasarte 5 veces te cuesta G 100.000.",
     "accion": "Este mes cargá la cuota en Plan, Fijos, con su día de vencimiento, así Tataí te la recuerda.",
     "quiz": {
      "p": "Cobrás por semana y la cuota es de G 300.000. ¿Qué te conviene?",
      "o": [
       "Esperar a la última semana del mes",
       "Pagarla cuando sobre algo",
       "Separar G 75.000 cada semana"
      ],
      "r": 2,
      "e": "En cuatro semanas la tenés completa y sin apuro."
     }
    },
    "pt": {
     "titulo": "Mensalidade da escola: como não atrasar",
     "cat": "Dívidas",
     "gancho": "A mensalidade tem data. Dá para se preparar.",
     "cuerpo": "A mensalidade vence todo mês no mesmo dia. O problema começa quando se paga com o que sobra, porque quase nunca sobra.\n\nSepare no dia em que recebe. Se você recebe por semana ou por dia, divida: é mais fácil guardar um pouco de cada vez do que juntar tudo no fim.\n\nPergunte três coisas na secretaria: se há desconto para pagar antes, quanto cobram por atraso e se podem passar o vencimento para depois do dia em que você recebe.\n\nSe em algum mês não vai dar, avise antes de vencer.",
     "dato": "Uma mensalidade de R$ 300 são R$ 75 por semana, durante 4 semanas. Se a multa é de R$ 20, atrasar 5 vezes custa R$ 100.",
     "accion": "Este mês, cadastre a mensalidade em Plano, Fixos, com o dia do vencimento, assim o Tataí lembra você.",
     "quiz": {
      "p": "Você recebe por semana e a mensalidade é de R$ 300. O que compensa?",
      "o": [
       "Esperar a última semana do mês",
       "Pagar quando sobrar algo",
       "Separar R$ 75 por semana"
      ],
      "r": 2,
      "e": "Em quatro semanas você tem o valor completo, sem correria."
     }
    }
   }
  ]
 },
 {
  "mes": "2027-03",
  "es": "Tu primer sueldo o tu primera changa",
  "pt": "Seu primeiro salário ou seu primeiro bico",
  "lecciones": [
   {
    "id": 301,
    "es": {
     "titulo": "Qué hacer con la primera plata que ganás",
     "cat": "Básicos",
     "gancho": "Si no decidís cuánto va para el gusto, el gusto se lleva todo.",
     "cuerpo": "Cobraste por primera vez y dan ganas de gastarlo todo. Darte un gusto está bien: te lo ganaste.\n\nLo que conviene es ponerle un número a ese gusto antes de salir a comprar.\n\nUna forma simple es dividir la plata en tres el mismo día: lo que necesitás hasta el próximo cobro, lo que guardás y lo que disfrutás.\n\nNo importa si el monto es chico. Estás armando la costumbre, y esa te va a servir cuando ganes más.",
     "dato": "El salario mínimo es de G 3.044.000 desde julio de 2026. Con el 9% de IPS descontado, cobrás unos G 2.770.000. Si necesitás G 1.900.000 para el mes y guardás G 270.000, te quedan G 600.000 para disfrutar.",
     "accion": "Este mes, el día que cobres, dividí la plata en tres antes de gastar.",
     "quiz": {
      "p": "Cobrás tu primer sueldo. ¿Cuándo decidís cuánto guardar?",
      "o": [
       "A fin de mes, con lo que sobre",
       "El mismo día que cobro",
       "Cuando gane un poco más"
      ],
      "r": 1,
      "e": "Lo que se deja para el final casi nunca llega."
     }
    },
    "pt": {
     "titulo": "O que fazer com o primeiro dinheiro que você ganha",
     "cat": "Básicos",
     "gancho": "Se você não decide quanto vai para o lazer, o lazer leva tudo.",
     "cuerpo": "Você recebeu pela primeira vez e dá vontade de gastar tudo. Dar um presente a si mesmo está certo: você mereceu.\n\nO que compensa é colocar um número nesse presente antes de sair para comprar.\n\nUm jeito simples é dividir o dinheiro em três no mesmo dia: o que precisa até o próximo pagamento, o que guarda e o que aproveita.\n\nNão importa se o valor é pequeno. Você está criando o costume, e ele vai servir quando ganhar mais.",
     "dato": "O salário mínimo é de R$ 1.743 em 2027. Com cerca de R$ 130 de INSS descontados, você recebe uns R$ 1.610. Se precisa de R$ 1.100 para o mês e guarda R$ 160, sobram R$ 350 para aproveitar.",
     "accion": "Este mês, no dia em que receber, divida o dinheiro em três antes de gastar.",
     "quiz": {
      "p": "Você recebe seu primeiro salário. Quando decide quanto guardar?",
      "o": [
       "No fim do mês, com o que sobrar",
       "No mesmo dia em que recebo",
       "Quando ganhar um pouco mais"
      ],
      "r": 1,
      "e": "O que fica para o final quase nunca chega."
     }
    }
   },
   {
    "id": 302,
    "es": {
     "titulo": "Cuánto cobrar por tu trabajo",
     "cat": "Emprender",
     "gancho": "Cobrar muy barato para que te elijan te puede salir caro.",
     "cuerpo": "Cuando empezás, la duda es siempre la misma: cuánto pido. Y por miedo a que digan que no, a veces pedís menos de lo que te cuesta.\n\nAntes de dar un precio, sumá lo que gastás en materiales y traslado. Después contá las horas, incluido el viaje, y multiplicalas por lo que querés ganar por hora.\n\nPreguntá también cuánto cobran otros por lo mismo en tu zona. Así sabés si estás muy abajo o muy arriba.\n\nDejá claro qué incluye el precio y cuándo te pagan. Con un mensaje de WhatsApp ya queda escrito.",
     "dato": "4 horas a G 25.000 son G 100.000. Sumale G 30.000 de materiales y G 10.000 de traslado: tenés que cobrar G 140.000.",
     "accion": "Este mes hacé esta cuenta con un trabajo que ya hiciste y fijate si cobraste bien.",
     "quiz": {
      "p": "Es un trabajo de 3 horas. Querés ganar G 20.000 por hora y gastás G 100.000 en materiales. ¿Cuánto cobrás?",
      "o": [
       "G 160.000",
       "G 60.000",
       "G 120.000"
      ],
      "r": 0,
      "e": "3 horas por G 20.000 son G 60.000, más G 100.000 de materiales."
     }
    },
    "pt": {
     "titulo": "Quanto cobrar pelo seu trabalho",
     "cat": "Empreender",
     "gancho": "Cobrar muito barato para ser escolhido pode sair caro.",
     "cuerpo": "Quando você começa, a dúvida é sempre a mesma: quanto eu peço. E por medo de ouvir não, às vezes pede menos do que custa.\n\nAntes de dar um preço, some o que gasta em material e deslocamento. Depois conte as horas, incluindo o trajeto, e multiplique pelo que quer ganhar por hora.\n\nPergunte também quanto outros cobram pela mesma coisa na sua região. Assim você sabe se está muito abaixo ou muito acima.\n\nDeixe claro o que o preço inclui e quando pagam. Uma mensagem de WhatsApp já deixa por escrito.",
     "dato": "4 horas a R$ 25 são R$ 100. Some R$ 30 de material e R$ 10 de deslocamento: você tem que cobrar R$ 140.",
     "accion": "Este mês, faça esta conta com um trabalho que você já fez e veja se cobrou bem.",
     "quiz": {
      "p": "É um trabalho de 3 horas. Você quer ganhar R$ 20 por hora e gasta R$ 100 em material. Quanto cobra?",
      "o": [
       "R$ 160",
       "R$ 60",
       "R$ 120"
      ],
      "r": 0,
      "e": "3 horas a R$ 20 são R$ 60, mais R$ 100 de material."
     }
    }
   },
   {
    "id": 303,
    "es": {
     "titulo": "Aportar en tu casa sin quedarte en cero",
     "cat": "Básicos",
     "gancho": "Podés ayudar en tu casa y también guardar algo para vos.",
     "cuerpo": "Cuando empezás a ganar, es normal que en tu casa esperen una ayuda. En muchas familias esa plata hace falta de verdad.\n\nLos problemas vienen cuando no se habla. Un mes das mucho, otro mes nada, y todos terminan molestos.\n\nProponé un monto fijo, o hacete cargo de una cuenta, como internet o el gas. Así en tu casa saben con qué cuentan y vos sabés cuánto te queda.\n\nSi te piden más de lo que podés, mostrá tus números. Con la cuenta a la vista se conversa mejor.",
     "dato": "Ganás G 3.000.000. Aportás G 450.000, gastás G 600.000 en transporte, comida y estudio, y guardás G 300.000. Te quedan G 1.650.000 para vos.",
     "accion": "Este mes hablá en tu casa y acordá un monto, o una cuenta, que puedas pagar siempre.",
     "quiz": {
      "p": "¿Qué ayuda más a evitar problemas en casa?",
      "o": [
       "Dar distinto cada mes, según cómo venga",
       "No contar cuánto gano",
       "Acordar un monto que pueda cumplir"
      ],
      "r": 2,
      "e": "Un monto acordado les da tranquilidad a todos."
     }
    },
    "pt": {
     "titulo": "Ajudar em casa sem ficar zerado",
     "cat": "Básicos",
     "gancho": "Você pode ajudar em casa e também guardar algo para você.",
     "cuerpo": "Quando você começa a ganhar, é normal que em casa esperem uma ajuda. Em muitas famílias esse dinheiro faz falta de verdade.\n\nOs problemas vêm quando não se conversa. Um mês você dá muito, no outro nada, e todos acabam chateados.\n\nProponha um valor fixo, ou assuma uma conta, como a internet ou o gás. Assim em casa sabem com o que contar e você sabe quanto sobra.\n\nSe pedirem mais do que você pode, mostre seus números. Com a conta à vista fica mais fácil conversar.",
     "dato": "Você ganha R$ 3.000. Contribui com R$ 450, gasta R$ 600 em transporte, comida e estudo, e guarda R$ 300. Sobram R$ 1.650 para você.",
     "accion": "Este mês, converse em casa e combine um valor, ou uma conta, que você possa pagar sempre.",
     "quiz": {
      "p": "O que mais ajuda a evitar problemas em casa?",
      "o": [
       "Dar um valor diferente a cada mês",
       "Não contar quanto ganho",
       "Combinar um valor que eu possa cumprir"
      ],
      "r": 2,
      "e": "Um valor combinado dá tranquilidade a todos."
     }
    }
   },
   {
    "id": 304,
    "es": {
     "titulo": "Tu primer ahorro, aunque sea chico",
     "cat": "Ahorro",
     "gancho": "G 5.000 por día parecen nada. Miralos en un año.",
     "cuerpo": "Mucha gente espera a ganar bien para empezar a ahorrar. El problema es que cuando ganás más, también gastás más.\n\nEmpezá con un monto que no te pese y ponele un motivo: un celular, un curso, la entrega de una moto. Cuesta menos ahorrar cuando sabés para qué.\n\nGuardalo aparte de la plata de todos los días. Si está todo junto, se mezcla y se gasta.\n\nY si un mes tenés que usarlo, no pasa nada. Volvé a empezar el mes siguiente.",
     "dato": "G 5.000 por día son G 150.000 en un mes de 30 días y G 1.825.000 en un año.",
     "accion": "Este mes creá en Tataí tu primera meta, ponele nombre y sumale algo, aunque sea poco.",
     "quiz": {
      "p": "¿Qué hace más fácil empezar a ahorrar?",
      "o": [
       "Esperar a ganar más",
       "Un motivo claro y un monto chico",
       "Guardar solo lo que sobra"
      ],
      "r": 1,
      "e": "Cuando sabés para qué ahorrás, cuesta menos decirle que no a otro gasto."
     }
    },
    "pt": {
     "titulo": "Sua primeira poupança, mesmo que pequena",
     "cat": "Poupança",
     "gancho": "R$ 5 por dia parece nada. Veja em um ano.",
     "cuerpo": "Muita gente espera ganhar bem para começar a poupar. O problema é que quando você ganha mais, também gasta mais.\n\nComece com um valor que não pese e dê um motivo a ele: um celular, um curso, a entrada de uma moto. É mais fácil poupar quando você sabe para quê.\n\nGuarde separado do dinheiro do dia a dia. Se está tudo junto, mistura e acaba.\n\nE se em um mês precisar usar, tudo bem. Comece de novo no mês seguinte.",
     "dato": "R$ 5 por dia são R$ 150 em um mês de 30 dias e R$ 1.825 em um ano.",
     "accion": "Este mês, crie no Tataí sua primeira meta, dê um nome e some algo, mesmo que pouco.",
     "quiz": {
      "p": "O que facilita começar a poupar?",
      "o": [
       "Esperar ganhar mais",
       "Um motivo claro e um valor pequeno",
       "Guardar só o que sobra"
      ],
      "r": 1,
      "e": "Quando você sabe para que poupa, fica mais fácil dizer não a outro gasto."
     }
    }
   }
  ]
 },
];
