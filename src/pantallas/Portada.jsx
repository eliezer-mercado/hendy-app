import { useState } from "react";
import { ArrowRight, BookOpen, Check, HeartHandshake, MessageCircle, Target, Trophy, UserRound } from "lucide-react";
import { useHendy, EN_ARTIFACT, PRO } from "../ctx.js";
import { Marca, Segmentos } from "../componentes.jsx";
import Tablero from "./Tablero.jsx";
import { plata } from "../lib/dinero.js";
import { irAPerfil, perfiles } from "../lib/estado.js";

// Ejemplo fijo y a la vista: ingreso 5.000.000, 10% de ahorro, día 20 de un mes de 30.
function Prueba() {
  const { e, t } = useHendy();
  const k = e.lang === "pt" ? 1 : 1000, mon = e.lang === "pt" ? "BRL" : "PYG", tope = 4500 * k;
  const [g, setG] = useState(2700), gasto = g * k, queda = tope - gasto, ritmo = gasto / 20 * 30 / tope;
  return <section className="prueba"><div className="ancho">
    <Tablero usado={gasto / tope} dia={20 / 30} fuego={queda < 0 ? 1 : Math.max(0.16, Math.min(1, (ritmo - 0.6) / 0.5))} monedas={Math.max(0, queda / tope)} etiqueta="" />
    <div><h2>{t("Mové el gasto y mirá la llama", "Mexa no gasto e veja a chama")}</h2>
      <p>{t("La llama es tu gasto. Las monedas son lo que te queda. Cuando gastás más rápido de lo que avanza el mes, el fuego crece.", "A chama é o seu gasto. As moedas são o que resta. Quando você gasta mais rápido do que o mês passa, o fogo cresce.")}</p>
      <label className="desliza" htmlFor="prueba-gasto"><span>{t("Gastado en 20 días", "Gasto em 20 dias")} <b>{plata(gasto, mon)}</b></span><input id="prueba-gasto" type="range" min="600" max="5000" step="100" value={g} onChange={(ev) => setG(+ev.target.value)} style={{ "--p": ((g - 600) / 44) + "%" }} /></label>
      <p className="res-prueba" role="status">{queda >= 0 ? <>{t("Podés gastar", "Você pode gastar")} <strong>{plata(queda / 11, mon)}</strong> {t("por día hasta fin de mes.", "por dia até o fim do mês.")}</> : <>{t("Te pasaste", "Você passou")} <strong>{plata(-queda, mon)}</strong> {t("de tu límite.", "do seu limite.")}</>}</p>
      <small>{t("Ejemplo: ingreso de ", "Exemplo: renda de ")}{plata(5000 * k, mon)}{t(", apartando 10% para ahorrar.", ", separando 10% para poupar.")}</small></div>
  </div></section>;
}

export default function Portada({ empezar }) {
  const { e, t, set, verDemo, abrirCuenta } = useHendy();
  const otros = EN_ARTIFACT ? [] : perfiles().filter((p) => !p.activo && p.nombre);
  const pasos = [
    [MessageCircle, t("Contás cómo estás", "Você conta como está"), t("Tres preguntas sobre tu situación, tus deudas y tu meta. Un minuto, sin juicios.", "Três perguntas sobre sua situação, suas dívidas e sua meta. Um minuto, sem julgamentos.")],
    [Target, t("Ves dónde estás parado", "Você vê onde está"), t("Tu Score de 0 a 100, tu fortaleza, tu riesgo y cuánto podés gastar hoy.", "Seu Score de 0 a 100, sua força, seu risco e quanto pode gastar hoje.")],
    [BookOpen, t("Aprendés de a poco", "Você aprende aos poucos"), t("Lecciones cortas, con una cuenta de verdad y un paso para este mes.", "Lições curtas, com uma conta de verdade e um passo para este mês.")],
    [Trophy, t("Avanzás acompañado", "Você avança acompanhado"), t("Racha, logros y un coach con IA que conoce tus números.", "Sequência, conquistas e um coach com IA que conhece seus números.")],
  ];
  const cambia = [[t("dinero", "dinheiro"), t("Libertad", "Liberdade")], [t("inversiones", "investimentos"), t("Tranquilidad", "Tranquilidade")], [t("presupuestos", "orçamentos"), t("Decisiones", "Decisões")]];
  const preguntas = [
    [t("¿Tataí es un banco?", "O Tataí é um banco?"), t("No. Tampoco es una fintech ni un curso. Es un proyecto independiente que no toca tu plata, no pide tus cuentas y no vende productos financieros.", "Não. Também não é uma fintech nem um curso. É um projeto independente que não mexe no seu dinheiro, não pede suas contas e não vende produtos financeiros.")],
    [t("¿Quién ve mis datos?", "Quem vê meus dados?"), EN_ARTIFACT ? t("Quedan en tu espacio privado. Si usás el Coach, la IA recibe tu pregunta y tus totales, sin tu nombre.", "Ficam no seu espaço privado. Se usar o Coach, a IA recebe sua pergunta e seus totais, sem seu nome.") : t("Se guardan en tu teléfono. Solo si creás una cuenta, que es opcional, se guarda también una copia en nuestro servidor para usarla en otro teléfono, y podés borrarla cuando quieras. Si usás el Coach, la IA recibe tu pregunta y tus totales, sin tu nombre.", "Ficam no seu celular. Só se você criar uma conta, que é opcional, uma cópia fica também no nosso servidor para usar em outro celular, e você pode apagá-la quando quiser. Se usar o Coach, a IA recebe sua pergunta e seus totais, sem seu nome.")],
    [t("¿Cómo la instalo en el celular?", "Como instalo no celular?"), t("En Android, abrí hendy.lat en Chrome, tocá los tres puntos y elegí «Instalar app» o «Agregar a pantalla de inicio». En iPhone, abrila en Safari, tocá Compartir y «Agregar a inicio».", "No Android, abra hendy.lat no Chrome, toque nos três pontos e escolha «Instalar app» ou «Adicionar à tela inicial». No iPhone, abra no Safari, toque em Compartilhar e «Adicionar à Tela de Início».")],
    [t("¿Y si no me entra lo mismo todos los meses?", "E se minha renda muda todo mês?"), t("Poné lo de un mes flojo. Lo que entre de más lo sumás aparte y Tataí recalcula.", "Coloque a de um mês fraco. O que entrar a mais você soma à parte e o Tataí recalcula.")],
  ];
  const cta = <button className="btn" onClick={empezar}>{t("Hacer mi diagnóstico gratis", "Fazer meu diagnóstico grátis")}<ArrowRight size={20} /></button>;
  return <div className="landing">
    <header className="ancho"><span className="logo"><Marca size={32} />tataí</span><div className="seg" role="group" aria-label="Idioma">{[["es", "ES", "Español"], ["pt", "PT", "Português"]].map(([l, x, n]) => <button key={l} aria-label={n} aria-pressed={e.lang === l} onClick={() => set({ lang: l, moneda: l === "pt" ? "BRL" : "PYG" })}>{x}</button>)}</div></header>
    <main>
      <section className="intro"><div className="ancho">
        <Tablero usado={0.72} dia={0.55} fuego={0.85} monedas={0.42} etiqueta="" />
        <div><h1>{t("Tu coach financiero", "Seu coach financeiro")}</h1>
          <p className="lema">{t("¿Estás hendy? Dejá de estarlo.", "Saia do aperto.")}</p>
          <p>{t("Tataí te dice cuánto podés gastar hoy, te muestra en qué se va tu plata y te acompaña hasta salir de las deudas.", "O Tataí diz quanto você pode gastar hoje, mostra para onde vai seu dinheiro e acompanha você até sair das dívidas.")}</p>
          <div className="acc">{cta}<button className="btn borde" onClick={verDemo}>{t("Ver un ejemplo", "Ver um exemplo")}</button></div>
          {!EN_ARTIFACT && <button className="enlace" onClick={abrirCuenta}>{t("Ya tengo cuenta", "Já tenho conta")}</button>}
          {otros.length > 0 && <div className="chips">{otros.map((p) => <button key={p.id} onClick={() => irAPerfil(p.id)}><UserRound size={16} /> {t("Entrar como ", "Entrar como ")}{p.nombre}</button>)}</div>}
        </div></div></section>
      <Prueba />
      <section className="ancho origen"><h2>{t("El fuego grande te quema. El fueguito te cocina la chipa.", "O fogo grande queima. O foguinho assa o pão de queijo.")}</h2><p className="gr">{t("En Paraguay, cuando la plata no alcanza, decimos que estamos hendy: prendidos fuego. Tataí es «fueguito» en guaraní, y te ayuda a apagar ese incendio.", "No Paraguai, quando o dinheiro não dá, a gente diz que está hendy: pegando fogo. Tataí é «foguinho» em guarani, e ajuda você a apagar esse incêndio.")}</p><p>{t("De ahí sale nuestra promesa: entender dónde estás y ayudarte a salir. Un paso por vez, sin retos y sin palabras difíciles. Y cada deuda que terminás de pagar se festeja con un ¡Embogue!: «apagalo», en guaraní.", "Daí vem a nossa promessa: entender onde você está e ajudar você a sair. Um passo de cada vez, sem broncas e sem palavras difíceis. E cada dívida que você termina de pagar é comemorada com um Embogue!: «apague», em guarani.")}</p>
        <ul className="cambia">{cambia.map(([a, b]) => <li key={a}><s>{a}</s><b>{b}</b></li>)}</ul></section>
      <section className="ancho"><h2>{t("Cómo te acompaña", "Como o Tataí acompanha você")}</h2><ol className="pasos">{pasos.map(([I, a, b]) => <li key={a}><span><I size={24} strokeWidth={1.8} /></span><div><h3>{a}</h3><p>{b}</p></div></li>)}</ol></section>
      <section className="ancho"><h2>{t("Gratis de verdad, Pro si querés más", "Grátis de verdade, Pro se quiser mais")}</h2><div className="planes">
        <div className="panel"><h3>{t("Gratis", "Grátis")}</h3><p className="grandote">Gs. 0</p><ul className="logros">{[t("Control de gastos, metas y deudas completo", "Controle de gastos, metas e dívidas completo"), t("Diagnóstico y Score", "Diagnóstico e Score"), t(`${PRO.leccionesGratis} lecciones, y una más por cada semana que anotás 3 días`, `${PRO.leccionesGratis} lições, e mais uma por semana em que você anota 3 dias`), t("Cada mes, una lección nueva a elección", "Todo mês, uma lição nova à sua escolha"), t("Resumen de cierre de mes", "Resumo de fechamento do mês"), t(`${PRO.coachGratis} preguntas al Coach por mes`, `${PRO.coachGratis} perguntas ao Coach por mês`)].map((x) => <li className="ok" key={x}><Check size={18} />{x}</li>)}</ul></div>
        <div className="panel pro"><h3>Tataí Pro</h3><p className="grandote">Gs. {PRO.precio} <small>{t("por 30 días", "por 30 dias")}</small></p><p>{t(`O Gs. ${PRO.anual} por un año entero.`, `Ou Gs. ${PRO.anual} por um ano inteiro.`)}</p><ul className="logros">{[t("Todo lo gratis", "Tudo do grátis"), t("Las 21 lecciones desde el primer día", "As 21 lições desde o primeiro dia"), t("4 lecciones nuevas cada mes", "4 lições novas todo mês"), t(`${PRO.coach} preguntas al Coach por mes`, `${PRO.coach} perguntas ao Coach por mês`), t("Análisis del cierre y plan del mes siguiente", "Análise do fechamento e plano do mês seguinte"), t("Una lección a medida cada mes", "Uma lição sob medida por mês")].map((x) => <li className="ok" key={x}><Check size={18} />{x}</li>)}</ul><small>{t("Sin renovación automática.", "Sem renovação automática.")}</small></div></div></section>
      <section className="ancho dudas"><h2>{t("Lo que todos preguntan", "O que todo mundo pergunta")}</h2>{preguntas.map(([a, b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}</section>
      <section className="cierre"><div className="ancho"><HeartHandshake size={40} strokeWidth={1.5} /><h2>{t("Cada persona merece vivir sin miedo al dinero.", "Toda pessoa merece viver sem medo do dinheiro.")}</h2>{cta}</div></section>
    </main>
    <footer className="ancho pie"><p>{t("Creado por Lic. Eliezer Mercado. Proyecto independiente, empresa unipersonal, RUC 2403667-6. No es un banco ni vende productos financieros.", "Criado por Lic. Eliezer Mercado. Projeto independente, empresa individual, RUC 2403667-6. Não é um banco nem vende produtos financeiros.")}</p><p>contacto@hendy.lat</p></footer>
  </div>;
}
