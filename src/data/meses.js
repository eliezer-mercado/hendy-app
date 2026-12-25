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
     cuerpo: "As festas terminam de ser pagas em janeiro: o cartão, as parcelas dos presentes, o fiado do churrasco e o que um primo emprestou.\n\nSeparadas parecem pouca coisa. Por isso vale ver tudo em uma lista só, com três dados: para quem você deve, quanto e quando vence.\n\nNão é para se culpar. Uma dívida com valor e data dá para planejar. Uma que fica rodando na cabeça, não.\n\nAnote também o que deve à família. Não cobrar juros não quer dizer que não estejam esperando.",
     dato: "Cartão R$ 800, parcelas R$ 350, fiado R$ 200 e um primo R$ 150: são R$ 1.500.",
     accion: "Este mês cadastre em Plano, Dívidas, tudo o que sobrou das festas. Até o menor valor.",
     quiz: { p: "Quais três dados você precisa de cada dívida?", o: ["Para quem deve, quanto e quando vence", "Com o que gastou, quando e com quem", "Só o total, mais ou menos"], r: 0, e: "Com esses três dados você já pode decidir qual pagar primeiro." },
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
     cuerpo: "Com a lista pronta, dá vontade de pôr um pouco em cada dívida. O problema é que assim todas continuam vivas e as que cobram juros continuam somando.\n\nFunciona melhor pagar o mínimo de todas e mandar o que sobra para uma só. Há dois jeitos de escolher.\n\nA mais cara: a que tem os juros mais altos, muitas vezes o cartão. É o jeito em que você perde menos dinheiro.\n\nA menor: você termina rápido e isso dá vontade de seguir, embora possa sair um pouco mais em juros.\n\nSe uma cobra muito mais juros que as outras, comece por ela.",
     dato: "R$ 1.000 a 4% ao mês geram R$ 40 de juros por mês. A 2%, R$ 20. A dívida é igual, mas uma custa o dobro.",
     accion: "Este mês escolha uma única dívida para atacar e pague o mínimo das outras. Em Plano, Dívidas, você pode comparar os dois caminhos.",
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
     accion: "Este mês fale com o credor que mais preocupa você, antes do vencimento, e peça o acordo por escrito.",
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
     accion: "Este mes creá en Hendy una meta que se llame Fiestas, con fecha 1 de diciembre.",
     quiz: { p: "Gastaste G 1.100.000 en las fiestas. ¿Cuánto separás por mes, de enero a noviembre, para no endeudarte la próxima?", o: ["G 50.000", "G 100.000", "G 200.000"], r: 1, e: "G 1.100.000 dividido en 11 meses son G 100.000." },
    },
    pt: {
     titulo: "Que dezembro não pegue você de novo", cat: "Poupança",
     gancho: "As festas caem sempre na mesma data. Não são um imprevisto.",
     cuerpo: "Todo ano é igual: chega dezembro e sai dinheiro de onde não tem.\n\nCalcule quanto gastou desta vez com comida, presentes e saídas. Divida pelos 11 meses que vão de janeiro a novembro. É isso que você teria que separar por mês.\n\nSe ainda está pagando dívidas caras, termine essas primeiro e comece com um valor pequeno. O que importa é que o dinheiro das festas tenha seu lugar desde já.\n\nAssim o 13º fica para algo seu, e não para tapar buraco.",
     dato: "Se você gastou R$ 1.650, separando R$ 150 por mês de janeiro a novembro chega a dezembro com tudo.",
     accion: "Este mês crie na Hendy uma meta chamada Festas, com data de 1º de dezembro.",
     quiz: { p: "Você gastou R$ 1.100 nas festas. Quanto separa por mês, de janeiro a novembro, para não se endividar na próxima?", o: ["R$ 50", "R$ 100", "R$ 200"], r: 1, e: "R$ 1.100 divididos em 11 meses são R$ 100." },
    },
   },
  ],
 },
];
