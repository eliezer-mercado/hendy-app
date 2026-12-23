// tipo: fijo (se paga una vez por mes) o variable (se gasta de a poco). grupo: para la regla 50-30-20.
export const CATEGORIAS = [
  { id: "comida", es: "Comida", pt: "Comida", tipo: "variable", grupo: "nec", pct: 25 },
  { id: "casa", es: "Vivienda", pt: "Moradia", tipo: "fijo", grupo: "nec", pct: 20 },
  { id: "servicios", es: "Servicios", pt: "Contas", tipo: "fijo", grupo: "nec", pct: 8 },
  { id: "transporte", es: "Transporte", pt: "Transporte", tipo: "variable", grupo: "nec", pct: 10 },
  { id: "salud", es: "Salud", pt: "Saúde", tipo: "variable", grupo: "nec", pct: 5 },
  { id: "educacion", es: "Educación", pt: "Educação", tipo: "fijo", grupo: "nec", pct: 5 },
  { id: "deudas", es: "Cuotas y deudas", pt: "Parcelas e dívidas", tipo: "fijo", grupo: "nec", pct: 7 },
  { id: "familia", es: "Familia", pt: "Família", tipo: "variable", grupo: "gus", pct: 4 },
  { id: "salidas", es: "Salidas y gustos", pt: "Lazer", tipo: "variable", grupo: "gus", pct: 4 },
  { id: "otros", es: "Otros", pt: "Outros", tipo: "variable", grupo: "gus", pct: 2 },
];
export const INGRESOS = [
  { id: "sueldo", es: "Sueldo", pt: "Salário" },
  { id: "negocio", es: "Negocio", pt: "Negócio" },
  { id: "extra", es: "Changa o extra", pt: "Bico ou extra" },
  { id: "otro_i", es: "Otro ingreso", pt: "Outra renda" },
];
export const cat = (id) => CATEGORIAS.find((c) => c.id === id) || INGRESOS.find((c) => c.id === id) || CATEGORIAS[9];
