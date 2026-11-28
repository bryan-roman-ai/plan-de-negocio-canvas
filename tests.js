'use strict';

/**
 * Pruebas unitarias de funciones puras para Plan de negocio en una tarde (Ecuador y LATAM).
 * Valores esperados calculados de forma independiente en Python (no a mano ni copiados del código).
 * Ejecutable con: node tests.js  (o deno run --allow-read --unstable-detect-cjs tests.js)
 * Sale con código 1 si alguna prueba falla.
 */

const app = require('./app.js');

const {
  PERFILES_TRIBUTARIOS,
  tasaAnualAMensual,
  calcularCostoNominaMensual,
  calcularPuntoEquilibrio,
  calcularVAN,
  calcularTIR,
  calcularFlujoCaja12Meses,
  calcularEscenarios,
  generarSerieUnidades,
  crearEjemploFicticio
} = app;

let aprobadas = 0;
let fallidas = 0;

function test(nombre, fn) {
  try {
    fn();
    aprobadas += 1;
    console.log('PASS:', nombre);
  } catch (err) {
    fallidas += 1;
    console.error('FAIL:', nombre);
    console.error('  ->', err && err.message ? err.message : err);
  }
}

function assertEqual(actual, esperado, msg) {
  if (actual !== esperado) {
    throw new Error((msg || 'Valor distinto') + ' | esperado: ' + esperado + ', obtenido: ' + actual);
  }
}

function assertClose(actual, esperado, tol, msg) {
  const tolerancia = typeof tol === 'number' ? tol : 1e-6;
  if (typeof actual !== 'number' || !Number.isFinite(actual) || Math.abs(actual - esperado) > tolerancia) {
    throw new Error(
      (msg || 'Valor fuera de tolerancia') +
        ' | esperado: ' +
        esperado +
        ', obtenido: ' +
        actual +
        ', tol: ' +
        tolerancia
    );
  }
}

function assertThrows(fn, msg) {
  let lanzo = false;
  try {
    fn();
  } catch (_e) {
    lanzo = true;
  }
  if (!lanzo) {
    throw new Error(msg || 'Se esperaba una excepción pero no se lanzó.');
  }
}

/* 1. Conversión de tasa efectiva anual a mensual */
test('tasaAnualAMensual: convierte 9,87 % EA (BCE Ecuador nov-2026) y 12 % EA', function () {
  assertClose(tasaAnualAMensual(0.0987), 0.007874816436424181, 1e-12, 'BCE 9,87 % EA');
  assertClose(tasaAnualAMensual(0.12), 0.009488792934583046, 1e-12, '12 % EA');
  assertClose(tasaAnualAMensual(0), 0, 1e-15, '0 % EA');
  assertThrows(function () {
    tasaAnualAMensual(-1);
  }, 'Debe rechazar tasa <= -1');
});

/* 2. Nómina mensual con carga patronal IESS Ecuador 2026 */
test('calcularCostoNominaMensual: aplica SBU 2026 (USD 482) + aporte patronal 11,15 % y personal 9,45 %', function () {
  const res = calcularCostoNominaMensual(
    [
      { puesto: 'Operación (1 SBU)', cantidad: 1, salarioMensual: 482 },
      { puesto: 'Comercial', cantidad: 1, salarioMensual: 650 }
    ],
    11.15,
    9.45
  );
  assertEqual(res.totalPersonas, 2, 'Total personas');
  assertClose(res.sueldoBrutoTotal, 1132, 1e-9, 'Sueldo bruto total');
  assertClose(res.aportePatronalTotal, 126.218, 1e-9, 'Aporte patronal IESS');
  assertClose(res.costoTotalEmpleador, 1258.218, 1e-9, 'Costo empleador');
  assertClose(res.aportePersonalTotal, 106.974, 1e-9, 'Aporte personal informativo');
});

/* 3. Punto de equilibrio */
test('calcularPuntoEquilibrio: caso base del ejemplo ficticio', function () {
  const pe = calcularPuntoEquilibrio({
    precioUnitario: 12.0,
    costoVariableUnitario: 5.4,
    costosFijosMensuales: 2238.218
  });
  assertEqual(pe.viable, true, 'Debe ser viable');
  assertClose(pe.margenContribucionUnitario, 6.6, 1e-9, 'MC unitario');
  assertClose(pe.razonMargenContribucion, 0.55, 1e-9, 'Razón MC');
  assertClose(pe.unidadesExactas, 339.1239393939394, 1e-9, 'PE unidades exactas');
  assertEqual(pe.unidadesRedondeadas, 340, 'PE unidades redondeadas arriba');
  assertClose(pe.ventasEquilibrio, 4069.4872727272727, 1e-6, 'PE ventas netas');
});

test('calcularPuntoEquilibrio: división entera exacta y caso no viable', function () {
  const exacto = calcularPuntoEquilibrio({
    precioUnitario: 25,
    costoVariableUnitario: 10,
    costosFijosMensuales: 1500
  });
  assertEqual(exacto.viable, true);
  assertEqual(exacto.unidadesRedondeadas, 100, 'No debe redondear 100.0 a 101');
  assertClose(exacto.ventasEquilibrio, 2500, 1e-9);

  const noViable = calcularPuntoEquilibrio({
    precioUnitario: 10,
    costoVariableUnitario: 12,
    costosFijosMensuales: 1000
  });
  assertEqual(noViable.viable, false, 'Margen negativo no es viable');
  assertEqual(noViable.unidadesRedondeadas, null);
  assertEqual(noViable.ventasEquilibrio, null);
});

/* 4. VAN y TIR simples */
test('calcularVAN y calcularTIR: flujo simple [-1000, 300, 300, 300, 300]', function () {
  const flujos = [-1000, 300, 300, 300, 300];
  assertClose(calcularVAN(flujos, 0.05), 63.78515124870802, 1e-9, 'VAN al 5 %');
  assertClose(calcularVAN(flujos, 0), 200, 1e-12, 'VAN al 0 % = suma algebraica');

  const tir = calcularTIR(flujos);
  assertClose(tir, 0.07713847295208354, 1e-7, 'TIR por período');
  assertClose(calcularVAN(flujos, tir), 0, 1e-6, 'VAN evaluado en la TIR debe ser ~0');
});

test('calcularTIR: retorna null si no hay cambio de signo o hay pocos flujos', function () {
  assertEqual(calcularTIR([100, 200, 300]), null, 'Todos positivos -> null');
  assertEqual(calcularTIR([-100, -50, -25]), null, 'Todos negativos -> null');
  assertEqual(calcularTIR([-100]), null, 'Un solo flujo -> null');
});

/* 5. Flujo de caja 12 meses completo (ejemplo ficticio Base) */
test('calcularFlujoCaja12Meses: verifica totales, Payback, IVA, VAN y TIR del ejemplo ficticio', function () {
  const ejemplo = crearEjemploFicticio();
  const inv = ejemplo.arranque.reduce(function (a, b) { return a + b.monto; }, 0);
  const nom = calcularCostoNominaMensual(
    ejemplo.nomina,
    ejemplo.perfilCustom.aportePatronalPct,
    ejemplo.perfilCustom.aportePersonalPct
  );
  const cfOp = ejemplo.costosFijosOperativos.reduce(function (a, b) { return a + b.monto; }, 0);

  const fl = calcularFlujoCaja12Meses({
    inversionInicial: inv,
    precioUnitario: ejemplo.economiaUnitaria.precioUnitario,
    costoVariableUnitario: ejemplo.economiaUnitaria.costoVariableUnitario,
    costosFijosMensuales: cfOp + nom.costoTotalEmpleador,
    unidadesMensuales: ejemplo.unidadesMensuales,
    ivaPct: ejemplo.perfilCustom.ivaPct,
    tasaDescuentoAnualPct: ejemplo.perfilCustom.tasaDescuentoAnualPct
  });

  assertEqual(fl.meses.length, 12, 'Debe devolver 12 meses');
  assertEqual(fl.totales.unidades, 5460, 'Unidades totales');
  assertClose(fl.totales.ingresos, 65520.0, 1e-6, 'Ingresos 12 m');
  assertClose(fl.totales.costosVariables, 29484.0, 1e-6, 'Costos variables 12 m');
  assertClose(fl.totales.costosFijos, 26858.616, 1e-6, 'Costos fijos 12 m');
  assertClose(fl.totales.flujoOperativo, 9177.384, 1e-6, 'Flujo operativo 12 m');
  assertClose(fl.totales.flujoAcumuladoFinal, 1177.384, 1e-6, 'Acumulado Mes 12');
  assertClose(fl.totales.ivaNeto, 5405.4, 1e-6, 'IVA neto informativo 12 m');
  assertEqual(fl.paybackMes, 12, 'Payback mes entero');
  assertClose(fl.paybackExacto, 11.426165157896893, 1e-6, 'Payback fraccional');
  assertClose(fl.van, 462.89305524406586, 1e-5, 'VAN 12 meses');
  assertClose(fl.tirMensual, 0.013362513340682391, 1e-6, 'TIR mensual');
  assertClose(fl.tirAnualEquivalente, 0.17267594378242412, 1e-5, 'TIR anual equivalente');
});

/* 6. Escenarios Pesimista / Base / Optimista */
test('calcularEscenarios: compara Pesimista, Base y Optimista contra cálculo independiente', function () {
  const ejemplo = crearEjemploFicticio();
  const inv = ejemplo.arranque.reduce(function (a, b) { return a + b.monto; }, 0);
  const nom = calcularCostoNominaMensual(
    ejemplo.nomina,
    ejemplo.perfilCustom.aportePatronalPct,
    ejemplo.perfilCustom.aportePersonalPct
  );
  const cfOp = ejemplo.costosFijosOperativos.reduce(function (a, b) { return a + b.monto; }, 0);

  const esc = calcularEscenarios(
    {
      inversionInicial: inv,
      precioUnitario: ejemplo.economiaUnitaria.precioUnitario,
      costoVariableUnitario: ejemplo.economiaUnitaria.costoVariableUnitario,
      costosFijosMensuales: cfOp + nom.costoTotalEmpleador,
      unidadesMensuales: ejemplo.unidadesMensuales,
      ivaPct: ejemplo.perfilCustom.ivaPct,
      tasaDescuentoAnualPct: ejemplo.perfilCustom.tasaDescuentoAnualPct
    },
    ejemplo.escenariosConfig
  );

  // Pesimista
  assertEqual(esc.pesimista.flujo.paybackMes, null, 'Pesimista no recupera en 12 m');
  assertClose(esc.pesimista.flujo.totales.flujoAcumuladoFinal, -10280.1968, 1e-4, 'Acumulado Pesimista');
  assertClose(esc.pesimista.flujo.van, -10355.749621922014, 1e-4, 'VAN Pesimista');
  assertClose(esc.pesimista.flujo.tirMensual, -0.16924819852694334, 1e-5, 'TIR mensual Pesimista');

  // Optimista
  assertEqual(esc.optimista.flujo.paybackMes, 8, 'Optimista recupera en Mes 8');
  assertClose(esc.optimista.flujo.paybackExacto, 7.794421631387493, 1e-5, 'Payback exacto Optimista');
  assertClose(esc.optimista.flujo.totales.flujoAcumuladoFinal, 12029.134, 1e-4, 'Acumulado Optimista');
  assertClose(esc.optimista.flujo.van, 10700.259524079094, 1e-4, 'VAN Optimista');
  assertClose(esc.optimista.flujo.tirMensual, 0.11508195087694773, 1e-5, 'TIR mensual Optimista');

  // Orden lógico económico: Optimista > Base > Pesimista
  if (!(esc.optimista.flujo.van > esc.base.flujo.van && esc.base.flujo.van > esc.pesimista.flujo.van)) {
    throw new Error('El VAN debe respetar Optimista > Base > Pesimista.');
  }
});

/* 7. Serie de rampa + integridad de presets oficiales y ejemplo ficticio */
test('generarSerieUnidades y metadatos de presets oficiales 2026 + ejemplo ficticio', function () {
  const serie = generarSerieUnidades(100, 10);
  assertEqual(serie.length, 12);
  assertEqual(serie[0], 100);
  assertEqual(serie[1], 110);
  assertEqual(serie[2], 121);

  // Presets obligatorios presentes
  ['ecuador', 'generico_usd', 'colombia', 'peru', 'mexico', 'chile', 'eeuu'].forEach(function (k) {
    if (!PERFILES_TRIBUTARIOS[k]) {
      throw new Error('Falta preset requerido: ' + k);
    }
    if (!Array.isArray(PERFILES_TRIBUTARIOS[k].fuentes) || PERFILES_TRIBUTARIOS[k].fuentes.length === 0) {
      throw new Error('Preset sin fuentes documentadas: ' + k);
    }
  });

  // Ecuador 2026 verificado
  assertEqual(PERFILES_TRIBUTARIOS.ecuador.ivaPct, 15, 'Ecuador IVA 15 %');
  assertEqual(PERFILES_TRIBUTARIOS.ecuador.salarioMinimo, 482, 'Ecuador SBU 2026 USD 482');
  assertEqual(PERFILES_TRIBUTARIOS.ecuador.aportePatronalPct, 11.15, 'Ecuador IESS patronal 11,15 %');
  assertEqual(PERFILES_TRIBUTARIOS.ecuador.aportePersonalPct, 9.45, 'Ecuador IESS personal 9,45 %');

  // Ejemplo ficticio claramente marcado y sin datos reales de Bottleyes
  const ej = crearEjemploFicticio();
  assertEqual(ej.esEjemploFicticio, true, 'Debe marcar esEjemploFicticio=true');
  const serializado = JSON.stringify(ej).toLowerCase();
  if (serializado.includes('bottleyes')) {
    throw new Error('El ejemplo ficticio no debe contener referencias a Bottleyes.');
  }
});

console.log('\nResumen de pruebas: ' + aprobadas + ' aprobadas, ' + fallidas + ' fallidas.');
if (fallidas > 0) {
  process.exit(1);
}
