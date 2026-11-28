/**
 * Plan de negocio en una tarde (Ecuador y LATAM)
 * Motor financiero puro + presets tributarios/laborales verificables + interfaz estática.
 * Herramienta educativa. No es asesoría financiera.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.PlanNegocioApp = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STORAGE_KEY = 'plan_negocio_canvas_v1';
  const THEME_KEY = 'plan_negocio_canvas_theme_v1';

  /* ============================================================================
   * 1. PRESETS TRIBUTARIOS Y LABORALES VERIFICABLES (CORTE NOVIEMBRE 2026)
   * ========================================================================== */
  const PERFILES_TRIBUTARIOS = {
    ecuador: {
      id: 'ecuador',
      nombre: 'Ecuador (USD — Oficial 2026)',
      pais: 'Ecuador',
      moneda: 'USD',
      simbolo: '$',
      decimales: 2,
      esGenericoEditable: false,
      ivaPct: 15,
      etiquetaImpuesto: 'IVA general',
      salarioMinimo: 482,
      etiquetaSalario: 'SBU mensual 2026',
      aportePatronalPct: 11.15,
      etiquetaPatronal: 'Aporte patronal IESS (sector privado)',
      aportePersonalPct: 9.45,
      etiquetaPersonal: 'Aporte personal IESS (informativo)',
      tasaDescuentoAnualPct: 9.87,
      tasaDescuentoEsOficial: true,
      notaTasaDescuento:
        'Tasa activa efectiva máxima BCE — segmento Productivo PYMES (9,87 % anual, cierre noviembre 2026; Productivo Empresarial: 10,19 %). Editable según tu costo de capital.',
      notaAlcance:
        'Aporte patronal IESS base del sector privado es 11,15 % sobre materia gravada (si aplica recaudación conjunta IECE/SECAP del 1 %, suma 12,15 %). Décimos 13.º y 14.º y fondos de reserva son provisiones adicionales que puedes incluir en costos fijos.',
      fuentes: [
        {
          concepto: 'IVA 15 %',
          entidad: 'SRI Ecuador',
          norma: 'Decretos Ejecutivos N.º 198 y 470; Circular Nro. NAC-DGECCGC25-00000006',
          fechaCorte: '2025-12-26 (vigente 2026)',
          cita: 'Tarifa general del IVA del 15 % vigente en 2026 mientras no se emita nuevo decreto.',
          url: 'https://www.sri.gob.ec'
        },
        {
          concepto: 'SBU USD 482,00',
          entidad: 'Ministerio del Trabajo (MDT)',
          norma: 'Acuerdo Ministerial Nro. MDT-2025-195 (R.O. Supl. 187)',
          fechaCorte: '2025-12-15 (vigente desde 2026-01-01)',
          cita: 'Salario Básico Unificado del trabajador en general fijado en USD 482,00 mensuales para 2026.',
          url: 'https://www.trabajo.gob.ec'
        },
        {
          concepto: 'Aportes IESS (11,15 % patronal / 9,45 % personal)',
          entidad: 'IESS Ecuador',
          norma: 'Resoluciones C.D. 501 y C.D. 515 (sector privado)',
          fechaCorte: 'Vigente 2026',
          cita: 'Sector privado bajo relación de dependencia: 11,15 % patronal y 9,45 % personal (total 20,60 %).',
          url: 'https://www.iess.gob.ec'
        },
        {
          concepto: 'Tasa activa máxima Productivo PYMES 9,87 % EA',
          entidad: 'Banco Central del Ecuador (BCE)',
          norma: 'Tasas de Interés Activas Efectivas Máximas Vigentes',
          fechaCorte: 'Noviembre 2026',
          cita: 'Productivo PYMES: 9,87 % anual; Productivo Empresarial: 10,19 % anual (techo legal efectivo).',
          url: 'https://www.bce.fin.ec'
        }
      ]
    },

    generico_usd: {
      id: 'generico_usd',
      nombre: 'Genérico USD / LATAM (Editable)',
      pais: 'Regional / USD',
      moneda: 'USD',
      simbolo: '$',
      decimales: 2,
      esGenericoEditable: true,
      ivaPct: 0,
      etiquetaImpuesto: 'IVA / Impuesto ventas (ejemplo editable)',
      salarioMinimo: 500,
      etiquetaSalario: 'Salario base mensual (ejemplo editable)',
      aportePatronalPct: 10,
      etiquetaPatronal: 'Carga patronal (ejemplo editable)',
      aportePersonalPct: 0,
      etiquetaPersonal: 'Aporte trabajador (ejemplo editable)',
      tasaDescuentoAnualPct: 12,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro demostrativo editable (12 % anual). No corresponde a una tasa oficial; reemplázalo por el costo de capital de tu país.',
      notaAlcance:
        'Perfil genérico en dólares estadounidenses para modelar negocios regionales o remotos. Todos los porcentajes y montos son editables y no representan tasas legales de un país específico.',
      fuentes: [
        {
          concepto: 'Parámetros demostrativos editables',
          entidad: 'Configuración de usuario',
          norma: 'Modo genérico USD / LATAM',
          fechaCorte: 'Editable por el usuario',
          cita: 'Valores de ejemplo editables para simulación en USD; selecciona un preset de país para cargar datos oficiales.',
          url: ''
        }
      ]
    },

    colombia: {
      id: 'colombia',
      nombre: 'Colombia (COP — Oficial 2026)',
      pais: 'Colombia',
      moneda: 'COP',
      simbolo: 'COP $',
      decimales: 0,
      esGenericoEditable: false,
      ivaPct: 19,
      etiquetaImpuesto: 'IVA general',
      salarioMinimo: 1750905,
      etiquetaSalario: 'SMMLV 2026',
      aportePatronalPct: 16,
      etiquetaPatronal: 'Carga patronal base exonerada (Pensión 12 % + Caja 4 %)',
      aportePersonalPct: 8,
      etiquetaPersonal: 'Aporte trabajador (Salud 4 % + Pensión 4 %)',
      tasaDescuentoAnualPct: 12,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro de ejemplo editable (12 % anual; no es tasa oficial). Ajusta según tasa DTF/IBR o costo de financiamiento.',
      notaAlcance:
        'SMMLV 2026 = COP 1.750.905 (auxilio de transporte adicional de COP 249.095 para hasta 2 SMMLV). La carga patronal del 16 % refleja Pensión (12 %) + Caja de Compensación (4 %) bajo exoneración Art. 114-1 ET / Ley 1607 (salarios < 10 SMMLV); excluye ARL (0,522 %–6,960 %) y rubros exonerados (Salud 8,5 %, SENA 2 %, ICBF 3 %).',
      fuentes: [
        {
          concepto: 'IVA general 19 %',
          entidad: 'DIAN / Estatuto Tributario',
          norma: 'Artículo 468 del Estatuto Tributario (Decreto 624 de 1989 / Ley 1819 de 2016)',
          fechaCorte: 'Vigente 2026',
          cita: 'La tarifa general del impuesto sobre las ventas es del diecinueve por ciento (19 %).',
          url: 'https://www.dian.gov.co'
        },
        {
          concepto: 'SMMLV COP 1.750.905',
          entidad: 'Ministerio del Trabajo Colombia',
          norma: 'Decretos 1469 y 1470 de 2025; Decreto 159 de 2026',
          fechaCorte: '2026',
          cita: 'SMMLV 2026 fijado en $1.750.905 y auxilio de transporte en $249.095.',
          url: 'https://www.mintrabajo.gov.co'
        },
        {
          concepto: 'Aportes empleador (12 % pensión + 4 % caja; exoneración Art. 114-1 ET)',
          entidad: 'Estatuto Tributario / Ley 1607 de 2012',
          norma: 'Art. 114-1 ET (exoneración < 10 SMMLV)',
          fechaCorte: 'Vigente 2026',
          cita: 'Pensión empleador 12 %, Caja 4 %; trabajador 4 % salud + 4 % pensión; ARL variable 0,522 %–6,960 %.',
          url: 'https://www.dian.gov.co'
        }
      ]
    },

    peru: {
      id: 'peru',
      nombre: 'Perú (PEN — Oficial 2026)',
      pais: 'Perú',
      moneda: 'PEN',
      simbolo: 'S/ ',
      decimales: 2,
      esGenericoEditable: false,
      ivaPct: 18,
      etiquetaImpuesto: 'IGV (16 % IGV + 2 % IPM)',
      salarioMinimo: 1230,
      etiquetaSalario: 'RMV (desde 1-oct-2026)',
      aportePatronalPct: 9,
      etiquetaPatronal: 'EsSalud empleador',
      aportePersonalPct: 13,
      etiquetaPersonal: 'ONP trabajador (informativo)',
      tasaDescuentoAnualPct: 12,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro de ejemplo editable (12 % anual; no es tasa oficial). Ajusta según tasa bancaria en soles.',
      notaAlcance:
        'RMV vigente desde el 1 de octubre de 2026: S/ 1.230,00 (aporte mínimo EsSalud 9 % = S/ 110,70). El aporte personal del 13 % corresponde a ONP (si el trabajador está en AFP, edita el porcentaje). CTS y gratificaciones son provisiones laborales adicionales.',
      fuentes: [
        {
          concepto: 'IGV 18 % (16 % + 2 % IPM)',
          entidad: 'SUNAT Perú',
          norma: 'TUO Ley del IGV e ISC',
          fechaCorte: 'Vigente 2026',
          cita: 'Tasa general de IGV del 18 % (16 % IGV más 2 % de Impuesto de Promoción Municipal).',
          url: 'https://www.sunat.gob.pe'
        },
        {
          concepto: 'RMV S/ 1.230,00',
          entidad: 'Ministerio de Trabajo y Promoción del Empleo (MTPE)',
          norma: 'Decreto Supremo N.º 015-2026-TR',
          fechaCorte: 'Vigente desde 2026-10-01',
          cita: 'Remuneración Mínima Vital incrementada a S/ 1.230,00 desde el 1 de octubre de 2026.',
          url: 'https://www.gob.pe'
        },
        {
          concepto: 'EsSalud 9 % empleador / ONP 13 % trabajador',
          entidad: 'SUNAT / ONP',
          norma: 'Ley N.º 26790 y Sistema Nacional de Pensiones',
          fechaCorte: 'Vigente 2026',
          cita: 'Aporte obligatorio del empleador a EsSalud: 9 % (mínimo S/ 110,70); retención ONP: 13 %.',
          url: 'https://www.gob.pe'
        }
      ]
    },

    mexico: {
      id: 'mexico',
      nombre: 'México (MXN — Oficial 2026)',
      pais: 'México',
      moneda: 'MXN',
      simbolo: 'MXN $',
      decimales: 2,
      esGenericoEditable: false,
      ivaPct: 16,
      etiquetaImpuesto: 'IVA general',
      salarioMinimo: 9451.2,
      etiquetaSalario: 'SMG mensual ref. (315,04/día × 30)',
      aportePatronalPct: 7,
      etiquetaPatronal: 'Base fija Retiro 2 % + INFONAVIT 5 % (editable IMSS)',
      aportePersonalPct: 0,
      etiquetaPersonal: 'Cuota obrera IMSS (editable según SBC)',
      tasaDescuentoAnualPct: 12,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro de ejemplo editable (12 % anual; no es tasa oficial). Ajusta según TIIE o costo de capital.',
      notaAlcance:
        'Salario Mínimo General 2026 = MXN 315,04 diarios (30 días = MXN 9.451,20; ZLFN = MXN 440,87/día). La carga patronal precargada del 7 % incluye únicamente los rubros fijos porcentuales Retiro (2 %) + INFONAVIT (5 %); el IMSS suma cuotas adicionales progresivas (CEAV 3,150 %–7,513 %, Invalidez y Vida 1,75 %, Guarderías 1 %, Enfermedades y Maternidad ligada a UMA y Riesgos de Trabajo) que puedes sumar editando el campo.',
      fuentes: [
        {
          concepto: 'IVA general 16 %',
          entidad: 'SAT México',
          norma: 'Ley del Impuesto al Valor Agregado',
          fechaCorte: 'Vigente 2026',
          cita: 'Tasa general de IVA del 16 % (estímulo fiscal del 8 % en Zona Libre de la Frontera Norte).',
          url: 'https://www.sat.gob.mx'
        },
        {
          concepto: 'SMG diario MXN 315,04 (ref. 30 días: 9.451,20)',
          entidad: 'CONASAMI (DOF)',
          norma: 'Resolución Consejo de Representantes CONASAMI 2026',
          fechaCorte: 'Vigente desde 2026-01-01',
          cita: 'Salario mínimo general en $315,04 diarios y Zona Libre de la Frontera Norte en $440,87 diarios.',
          url: 'https://www.gob.mx/conasami'
        },
        {
          concepto: 'Cuotas patronales Retiro 2 % + INFONAVIT 5 % (+ IMSS progresivo)',
          entidad: 'IMSS / INFONAVIT',
          norma: 'Ley del Seguro Social y reforma de pensiones CEAV 2026',
          fechaCorte: 'Vigente 2026',
          cita: 'Retiro 2,000 %, INFONAVIT 5,000 %, Invalidez y Vida 1,75 %, Guarderías 1,00 %, CEAV 3,150 %–7,513 %.',
          url: 'https://www.imss.gob.mx'
        }
      ]
    },

    chile: {
      id: 'chile',
      nombre: 'Chile (CLP — Oficial 2026)',
      pais: 'Chile',
      moneda: 'CLP',
      simbolo: 'CLP $',
      decimales: 0,
      esGenericoEditable: false,
      ivaPct: 19,
      etiquetaImpuesto: 'IVA general',
      salarioMinimo: 553553,
      etiquetaSalario: 'IMM 18–65 años (desde 1-may-2026)',
      aportePatronalPct: 5.9,
      etiquetaPatronal: 'Cesantía 2,4 % + Reforma Ley 21.735 3,5 %',
      aportePersonalPct: 0,
      etiquetaPersonal: 'Cotización trabajador (editable según AFP/Salud)',
      tasaDescuentoAnualPct: 10,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro de ejemplo editable (10 % anual; no es tasa oficial). Ajusta según tasa bancaria en CLP.',
      notaAlcance:
        'IMM vigente desde el 1 de mayo de 2026: CLP 553.553 (18–65 años; enero–abril 2026 fue CLP 539.000). Carga patronal del 5,90 % = Seguro de Cesantía contrato indefinido (2,40 %) + cotización adicional empleador Ley N.º 21.735 vigente desde agosto 2026 (3,50 %, con SIS integrado); excluye mutualidad Ley 16.744 variable según accidentabilidad.',
      fuentes: [
        {
          concepto: 'IVA 19 %',
          entidad: 'Servicio de Impuestos Internos (SII)',
          norma: 'Decreto Ley N.º 825',
          fechaCorte: 'Vigente 2026',
          cita: 'Tasa general de Impuesto al Valor Agregado del 19 % sobre ventas y servicios afectos.',
          url: 'https://www.sii.cl'
        },
        {
          concepto: 'IMM CLP 553.553',
          entidad: 'Dirección del Trabajo (DT)',
          norma: 'Ley N.º 21.830 (y Ley N.º 21.751)',
          fechaCorte: 'Vigente desde 2026-05-01',
          cita: 'Ingreso Mínimo Mensual para trabajadores de 18 a 65 años: $553.553 desde el 1 de mayo de 2026.',
          url: 'https://www.dt.gob.cl'
        },
        {
          concepto: 'Cotización empleador 2,4 % AFC + 3,5 % Ley 21.735',
          entidad: 'Subsecretaría de Previsión Social',
          norma: 'Ley N.º 19.728 (AFC) y Ley N.º 21.735 (Reforma Previsional)',
          fechaCorte: 'Vigente desde 2026-08-01',
          cita: 'Seguro de Cesantía empleador 2,4 % (indefinido) y cotización adicional empleador 3,5 % desde agosto 2026 con SIS integrado.',
          url: 'https://www.previsionsocial.gob.cl'
        }
      ]
    },

    eeuu: {
      id: 'eeuu',
      nombre: 'Estados Unidos (USD — Oficial 2026)',
      pais: 'Estados Unidos',
      moneda: 'USD',
      simbolo: '$',
      decimales: 2,
      esGenericoEditable: false,
      ivaPct: 0,
      etiquetaImpuesto: 'Impuesto federal ventas (0 %; editar estatal)',
      salarioMinimo: 1160,
      etiquetaSalario: 'Mínimo federal ref. (USD 7,25/h × 160 h)',
      aportePatronalPct: 7.65,
      etiquetaPatronal: 'FICA empleador (6,2 % SS + 1,45 % Medicare)',
      aportePersonalPct: 7.65,
      etiquetaPersonal: 'FICA empleado (6,2 % SS + 1,45 % Medicare)',
      tasaDescuentoAnualPct: 10,
      tasaDescuentoEsOficial: false,
      notaTasaDescuento:
        'Parámetro de ejemplo editable (10 % anual; no es tasa oficial). Ajusta según costo de financiamiento en USD.',
      notaAlcance:
        'Estados Unidos no tiene IVA federal; edita el porcentaje si deseas modelar sales tax estatal/local. El salario mínimo federal FLSA es USD 7,25/hora (160 h/mes = USD 1.160,00); muchos estados fijan mínimos mayores. FICA empleador no incluye FUTA/SUTA estatal.',
      fuentes: [
        {
          concepto: 'FICA empleador y empleado 7,65 % (6,2 % SS + 1,45 % Medicare)',
          entidad: 'Internal Revenue Service (IRS)',
          norma: 'IRS Topic No. 751 / Publication 15',
          fechaCorte: 'Vigente 2026',
          cita: 'Social Security 6.2% employer + 6.2% employee (up to wage base); Medicare 1.45% each (7.65% combined).',
          url: 'https://www.irs.gov/taxtopics/tc751'
        },
        {
          concepto: 'Salario mínimo federal USD 7,25/hora',
          entidad: 'U.S. Department of Labor (WHD)',
          norma: 'Fair Labor Standards Act (FLSA)',
          fechaCorte: 'Vigente 2026',
          cita: 'Federal minimum wage is $7.25 per hour (higher state/local minimum wages override federal baseline).',
          url: 'https://www.dol.gov/agencies/whd/minimum-wage'
        }
      ]
    }
  };

  /* ============================================================================
   * 2. MOTOR FINANCIERO PURO (EXPORTABLE Y PROBADO EN tests.js)
   * ========================================================================== */

  /**
   * Convierte una tasa efectiva anual (decimal, ej. 0.0987) a tasa efectiva mensual.
   * Fórmula: r_m = (1 + r_a)^(1/12) - 1
   */
  function tasaAnualAMensual(tasaAnualEfectiva) {
    if (!Number.isFinite(tasaAnualEfectiva) || tasaAnualEfectiva <= -1) {
      throw new RangeError('La tasa efectiva anual debe ser un número finito mayor que -1.');
    }
    return Math.pow(1 + tasaAnualEfectiva, 1 / 12) - 1;
  }

  /**
   * Calcula el costo mensual de nómina incorporando la carga patronal del perfil
   * y el aporte personal informativo del trabajador.
   */
  function calcularCostoNominaMensual(empleados, aportePatronalPct, aportePersonalPct) {
    const lista = Array.isArray(empleados) ? empleados : [];
    const pctPatronal = Math.max(0, Number(aportePatronalPct) || 0);
    const pctPersonal = Math.max(0, Number(aportePersonalPct) || 0);

    let totalPersonas = 0;
    let sueldoBrutoTotal = 0;

    const detalle = lista.map(function (emp) {
      const cantidad = Math.max(0, Number(emp.cantidad) || 0);
      const salarioMensual = Math.max(0, Number(emp.salarioMensual) || 0);
      const bruto = cantidad * salarioMensual;
      const aportePatronal = bruto * (pctPatronal / 100);
      const aportePersonal = bruto * (pctPersonal / 100);
      totalPersonas += cantidad;
      sueldoBrutoTotal += bruto;
      return {
        puesto: emp.puesto || 'Puesto',
        cantidad: cantidad,
        salarioMensual: salarioMensual,
        bruto: bruto,
        aportePatronal: aportePatronal,
        costoTotalEmpleador: bruto + aportePatronal,
        aportePersonal: aportePersonal,
        liquidoReferencial: bruto - aportePersonal
      };
    });

    const aportePatronalTotal = sueldoBrutoTotal * (pctPatronal / 100);
    const aportePersonalTotal = sueldoBrutoTotal * (pctPersonal / 100);

    return {
      totalPersonas: totalPersonas,
      sueldoBrutoTotal: sueldoBrutoTotal,
      aportePatronalPct: pctPatronal,
      aportePatronalTotal: aportePatronalTotal,
      costoTotalEmpleador: sueldoBrutoTotal + aportePatronalTotal,
      aportePersonalPct: pctPersonal,
      aportePersonalTotal: aportePersonalTotal,
      liquidoReferencialTotal: sueldoBrutoTotal - aportePersonalTotal,
      detalle: detalle
    };
  }

  /**
   * Calcula el Punto de Equilibrio operativo mensual.
   * MC_u = P - CV_u
   * %MC  = MC_u / P
   * PE_u = CF / MC_u
   * PE_$ = CF / %MC
   */
  function calcularPuntoEquilibrio(params) {
    const precioUnitario = Number(params.precioUnitario) || 0;
    const costoVariableUnitario = Number(params.costoVariableUnitario) || 0;
    const costosFijosMensuales = Math.max(0, Number(params.costosFijosMensuales) || 0);

    const margenContribucionUnitario = precioUnitario - costoVariableUnitario;
    const razonMargenContribucion =
      precioUnitario > 0 ? margenContribucionUnitario / precioUnitario : 0;

    if (precioUnitario <= 0 || margenContribucionUnitario <= 0) {
      return {
        viable: false,
        margenContribucionUnitario: margenContribucionUnitario,
        razonMargenContribucion: razonMargenContribucion,
        unidadesExactas: null,
        unidadesRedondeadas: null,
        ventasEquilibrio: null
      };
    }

    const unidadesExactas = costosFijosMensuales / margenContribucionUnitario;
    const unidadesRedondeadas =
      unidadesExactas <= 0 ? 0 : Math.ceil(unidadesExactas - 1e-12);
    const ventasEquilibrio = costosFijosMensuales / razonMargenContribucion;

    return {
      viable: true,
      margenContribucionUnitario: margenContribucionUnitario,
      razonMargenContribucion: razonMargenContribucion,
      unidadesExactas: unidadesExactas,
      unidadesRedondeadas: unidadesRedondeadas,
      ventasEquilibrio: ventasEquilibrio
    };
  }

  /**
   * Calcula el Valor Actual Neto (VAN) para una serie de flujos [FC_0, FC_1, ..., FC_n]
   * dada una tasa por período (en decimal, ej. 0.01 = 1 % por período).
   */
  function calcularVAN(flujos, tasaPorPeriodo) {
    if (!Array.isArray(flujos) || flujos.length === 0) {
      throw new Error('Se requiere un arreglo no vacío de flujos de caja.');
    }
    if (!Number.isFinite(tasaPorPeriodo) || tasaPorPeriodo <= -1) {
      throw new RangeError('La tasa por período debe ser finita y mayor que -1.');
    }

    let van = 0;
    for (let t = 0; t < flujos.length; t++) {
      const cf = Number(flujos[t]) || 0;
      van += cf / Math.pow(1 + tasaPorPeriodo, t);
    }
    return van;
  }

  /**
   * Calcula la Tasa Interna de Retorno (TIR) por período (decimal) tal que VAN(flujos, r) = 0.
   * Usa búsqueda de cambio de signo en malla adaptativa + bisección (100 iteraciones)
   * para evitar divergencias. Devuelve null si no existe raíz válida en (-0.99, 100].
   */
  function calcularTIR(flujos) {
    if (!Array.isArray(flujos) || flujos.length < 2) {
      return null;
    }

    let tienePositivo = false;
    let tieneNegativo = false;
    for (let i = 0; i < flujos.length; i++) {
      const v = Number(flujos[i]) || 0;
      if (v > 0) tienePositivo = true;
      if (v < 0) tieneNegativo = true;
    }
    if (!tienePositivo || !tieneNegativo) {
      return null;
    }

    // Malla ordenada de tasas candidatas (por período)
    const malla = [];
    for (let r = -0.99; r < 0; r += 0.01) malla.push(Number(r.toFixed(4)));
    for (let r = 0; r <= 2.0; r += 0.01) malla.push(Number(r.toFixed(4)));
    for (let r = 2.1; r <= 10.0; r += 0.1) malla.push(Number(r.toFixed(4)));
    for (let r = 11.0; r <= 100.0; r += 1.0) malla.push(Number(r.toFixed(4)));

    let lo = null;
    let hi = null;
    let prevR = malla[0];
    let prevVal = calcularVAN(flujos, prevR);

    if (Math.abs(prevVal) < 1e-10) {
      return prevR;
    }

    for (let i = 1; i < malla.length; i++) {
      const currR = malla[i];
      const currVal = calcularVAN(flujos, currR);
      if (Math.abs(currVal) < 1e-10) {
        return currR;
      }
      if (prevVal * currVal < 0) {
        lo = prevR;
        hi = currR;
        break;
      }
      prevR = currR;
      prevVal = currVal;
    }

    if (lo === null || hi === null) {
      return null;
    }

    let fLo = calcularVAN(flujos, lo);
    for (let iter = 0; iter < 100; iter++) {
      const mid = (lo + hi) / 2;
      const fMid = calcularVAN(flujos, mid);
      if (Math.abs(fMid) < 1e-12 || (hi - lo) < 1e-12) {
        return mid;
      }
      if (fLo * fMid <= 0) {
        hi = mid;
      } else {
        lo = mid;
        fLo = fMid;
      }
    }

    const raiz = (lo + hi) / 2;
    return Math.abs(calcularVAN(flujos, raiz)) < 1e-5 ? raiz : null;
  }

  /**
   * Proyecta el flujo de caja operativo a 12 meses (en montos netos sin IVA),
   * más el saldo neto informativo de IVA por liquidar, Payback simple, VAN y TIR.
   */
  function calcularFlujoCaja12Meses(params) {
    const inversionInicial = Math.max(0, Number(params.inversionInicial) || 0);
    const precioUnitario = Math.max(0, Number(params.precioUnitario) || 0);
    const costoVariableUnitario = Math.max(0, Number(params.costoVariableUnitario) || 0);
    const costosFijosMensuales = Math.max(0, Number(params.costosFijosMensuales) || 0);
    const ivaPct = Math.max(0, Number(params.ivaPct) || 0);
    const tasaDescuentoAnualPct = Number(params.tasaDescuentoAnualPct) || 0;

    const unidadesEntrada = Array.isArray(params.unidadesMensuales)
      ? params.unidadesMensuales
      : [];
    const unidadesMensuales = [];
    for (let i = 0; i < 12; i++) {
      unidadesMensuales.push(Math.max(0, Number(unidadesEntrada[i]) || 0));
    }

    const meses = [];
    let acumulado = -inversionInicial;
    let totalUnidades = 0;
    let totalIngresos = 0;
    let totalCostosVariables = 0;
    let totalCostosFijos = 0;
    let totalFlujoOperativo = 0;
    let totalIvaVentas = 0;
    let totalIvaComprasVar = 0;
    let paybackMes = inversionInicial === 0 ? 0 : null;
    let paybackExacto = inversionInicial === 0 ? 0 : null;

    for (let i = 0; i < 12; i++) {
      const unidades = unidadesMensuales[i];
      const ingresos = unidades * precioUnitario;
      const costosVariables = unidades * costoVariableUnitario;
      const margenContribucion = ingresos - costosVariables;
      const costosFijos = costosFijosMensuales;
      const flujoOperativo = margenContribucion - costosFijos;
      const acumuladoAnterior = acumulado;
      acumulado = acumuladoAnterior + flujoOperativo;

      const ivaVentas = ingresos * (ivaPct / 100);
      const ivaComprasVar = costosVariables * (ivaPct / 100);
      const ivaNeto = ivaVentas - ivaComprasVar;

      if (paybackMes === null && acumulado >= 0) {
        paybackMes = i + 1;
        paybackExacto =
          flujoOperativo > 0 ? i + -acumuladoAnterior / flujoOperativo : i + 1;
      }

      totalUnidades += unidades;
      totalIngresos += ingresos;
      totalCostosVariables += costosVariables;
      totalCostosFijos += costosFijos;
      totalFlujoOperativo += flujoOperativo;
      totalIvaVentas += ivaVentas;
      totalIvaComprasVar += ivaComprasVar;

      meses.push({
        mes: i + 1,
        unidades: unidades,
        ingresos: ingresos,
        costosVariables: costosVariables,
        margenContribucion: margenContribucion,
        costosFijos: costosFijos,
        flujoOperativo: flujoOperativo,
        flujoAcumulado: acumulado,
        ivaVentas: ivaVentas,
        ivaComprasVar: ivaComprasVar,
        ivaNeto: ivaNeto
      });
    }

    const flujos = [-inversionInicial].concat(
      meses.map(function (m) {
        return m.flujoOperativo;
      })
    );
    const tasaMensual = tasaAnualAMensual(tasaDescuentoAnualPct / 100);
    const van = calcularVAN(flujos, tasaMensual);
    const tirMensual = calcularTIR(flujos);
    const tirAnualEquivalente =
      tirMensual !== null && tirMensual > -1
        ? Math.pow(1 + tirMensual, 12) - 1
        : null;

    return {
      inversionInicial: inversionInicial,
      meses: meses,
      flujos: flujos,
      totales: {
        unidades: totalUnidades,
        ingresos: totalIngresos,
        costosVariables: totalCostosVariables,
        costosFijos: totalCostosFijos,
        flujoOperativo: totalFlujoOperativo,
        flujoAcumuladoFinal: acumulado,
        ivaVentas: totalIvaVentas,
        ivaComprasVar: totalIvaComprasVar,
        ivaNeto: totalIvaVentas - totalIvaComprasVar
      },
      paybackMes: paybackMes,
      paybackExacto: paybackExacto,
      tasaDescuentoAnualPct: tasaDescuentoAnualPct,
      tasaDescuentoMensual: tasaMensual,
      van: van,
      tirMensual: tirMensual,
      tirAnualEquivalente: tirAnualEquivalente
    };
  }

  /**
   * Genera la proyección de 3 escenarios (Pesimista, Base, Optimista) aplicando
   * multiplicadores sobre unidades, precio, costo variable y costos fijos.
   */
  function calcularEscenarios(baseParams, configEscenarios) {
    const defaults = {
      pesimista: {
        clave: 'pesimista',
        nombre: 'Pesimista',
        multUnidades: 0.75,
        multPrecio: 1.0,
        multCostoVar: 1.05,
        multCostoFijo: 1.05
      },
      base: {
        clave: 'base',
        nombre: 'Base',
        multUnidades: 1.0,
        multPrecio: 1.0,
        multCostoVar: 1.0,
        multCostoFijo: 1.0
      },
      optimista: {
        clave: 'optimista',
        nombre: 'Optimista',
        multUnidades: 1.25,
        multPrecio: 1.0,
        multCostoVar: 0.95,
        multCostoFijo: 1.0
      }
    };

    const cfg = configEscenarios || defaults;
    const claves = ['pesimista', 'base', 'optimista'];
    const resultado = {};

    claves.forEach(function (k) {
      const c = Object.assign({}, defaults[k], cfg[k] || {});
      const precio = (Number(baseParams.precioUnitario) || 0) * c.multPrecio;
      const costoVar = (Number(baseParams.costoVariableUnitario) || 0) * c.multCostoVar;
      const costosFijos = (Number(baseParams.costosFijosMensuales) || 0) * c.multCostoFijo;
      const unidades = (baseParams.unidadesMensuales || []).map(function (u) {
        return Math.max(0, (Number(u) || 0) * c.multUnidades);
      });

      const puntoEquilibrio = calcularPuntoEquilibrio({
        precioUnitario: precio,
        costoVariableUnitario: costoVar,
        costosFijosMensuales: costosFijos
      });

      const flujo = calcularFlujoCaja12Meses({
        inversionInicial: baseParams.inversionInicial,
        precioUnitario: precio,
        costoVariableUnitario: costoVar,
        costosFijosMensuales: costosFijos,
        unidadesMensuales: unidades,
        ivaPct: baseParams.ivaPct,
        tasaDescuentoAnualPct: baseParams.tasaDescuentoAnualPct
      });

      resultado[k] = {
        config: c,
        puntoEquilibrio: puntoEquilibrio,
        flujo: flujo
      };
    });

    return resultado;
  }

  /**
   * Genera un vector de 12 meses a partir de unidades iniciales y tasa de crecimiento mensual (%).
   */
  function generarSerieUnidades(unidadesMes1, crecimientoMensualPct) {
    const base = Math.max(0, Number(unidadesMes1) || 0);
    const g = (Number(crecimientoMensualPct) || 0) / 100;
    const serie = [];
    for (let i = 0; i < 12; i++) {
      serie.push(Math.round(base * Math.pow(1 + g, i)));
    }
    return serie;
  }

  /* ============================================================================
   * 3. ESTADO INICIAL: EJEMPLO FICTICIO PRECARGADO + PLANTILLA EN BLANCO
   * ========================================================================== */

  function crearEjemploFicticio() {
    const ec = PERFILES_TRIBUTARIOS.ecuador;
    return {
      version: 1,
      esEjemploFicticio: true,
      meta: {
        nombreProyecto: 'Café Sierra Viva — Tostaduría & Suscripción (EJEMPLO FICTICIO)',
        subtitulo:
          'Plan de ejemplo 100 % ficticio de suscripción mensual de café tostado de altura (bolsa 340 g) en Quito, Ecuador. Modifica cualquier campo o inicia un plan en blanco.',
        ciudadPais: 'Quito, Ecuador',
        productoUnidad: 'Bolsa de café tostado de especialidad (340 g)'
      },
      perfilId: 'ecuador',
      perfilCustom: {
        moneda: ec.moneda,
        simbolo: ec.simbolo,
        decimales: ec.decimales,
        ivaPct: ec.ivaPct,
        salarioMinimo: ec.salarioMinimo,
        aportePatronalPct: ec.aportePatronalPct,
        aportePersonalPct: ec.aportePersonalPct,
        tasaDescuentoAnualPct: ec.tasaDescuentoAnualPct
      },
      canvas: {
        sociosClave: [
          'Microproductores de café de altura (Pichincha e Imbabura)',
          'Taller aliado de maquila de tueste por lotes pequeños',
          'Courier urbano local para entregas quincenales en Quito'
        ],
        actividadesClave: [
          'Selección, catación y control de frescura de lotes mensuales',
          'Empaque con válvula desgasificadora y etiquetado de trazabilidad',
          'Gestión de suscripciones, cobro recurrente y retención por WhatsApp'
        ],
        recursosClave: [
          'Marca editorial y catálogo de orígenes ecuatorianos',
          'Base de clientes suscritos y recetario digital de extracción',
          'Equipo de molienda, sellado y balanza de precisión'
        ],
        propuestaValor: [
          'Café ecuatoriano recién tostado (<7 días) entregado a domicilio con ficha del productor',
          'Molienda personalizada por método (V60, prensa francesa, espresso) sin compromiso anual',
          'Ahorro frente a compra unitaria en tiendas gourmet con entrega predecible'
        ],
        relacionesClientes: [
          'Atención directa por WhatsApp Business para pausar o cambiar molienda',
          'Club de catación trimestral y guía impresa de preparación en la primera entrega'
        ],
        canales: [
          'Tienda web directa con enlace de pago y suscripción mensual',
          'Instagram/TikTok orgánico + alianzas con oficinas y coworkings',
          'Ferias de diseño y cafeterías independientes locales'
        ],
        segmentosClientes: [
          'Profesionales remotos y trabajadores de oficina en Quito (25–45 años) que preparan café en casa',
          'Pequeñas oficinas y estudios creativos (5–15 personas) que compran 4 a 10 bolsas al mes'
        ],
        estructuraCostos: [
          'Costos variables: café pergamino/tostado, empaque compostable, comisión de pago y envío local',
          'Costos fijos: nómina base con aporte patronal IESS, arriendo de bodega/taller, software y pauta'
        ],
        fuentesIngresos: [
          'Suscripción mensual recurrente (1 o 2 bolsas de 340 g)',
          'Venta puntual de paquetes de regalo corporativos y degustación'
        ]
      },
      foda: {
        fortalezas: [
          'Acceso directo a orígenes de especialidad ecuatorianos sin intermediarios extensos',
          'Estructura liviana: tueste maquilado al inicio evita comprar tostadora industrial de alto CAPEX',
          'Modelo recurrente que mejora la previsibilidad de flujo de caja'
        ],
        oportunidades: [
          'Crecimiento sostenido del consumo de café de especialidad en casa y trabajo híbrido',
          'Demanda de regalos corporativos locales con trazabilidad para empresas en Quito y Guayaquil',
          'Posibilidad de escalar a oficinas B2B con consumo recurrente'
        ],
        debilidades: [
          'Marca nueva sin base previa de clientes ni reconocimiento orgánico',
          'Dependencia inicial de un taller tercero para la capacidad de tueste',
          'Logística de última milla puede encarecer pedidos unitarios fuera de zonas céntricas'
        ],
        amenazas: [
          'Volatilidad del precio internacional del café verde y cosechas afectadas por clima',
          'Competencia consolidada de cafeterías locales y marcas en supermercados',
          'Sensibilidad del gasto discrecional ante desaceleración económica'
        ]
      },
      estrategias: {
        fo: [
          'Lanzar plan "Oficina Sierra Viva" (paquetes de 6 bolsas/mes) aprovechando la recurrencia y el acceso directo a productores.',
          'Crear kits de regalo corporativo con ficha de trazabilidad para campañas de fin de año.'
        ],
        fa: [
          'Asegurar precios de café verde mediante acuerdos trimestrales con 2 fincas aliadas para amortiguar volatilidad.',
          'Diferenciarse de supermercados garantizando fecha de tueste impresa (<7 días) y molienda bajo pedido.'
        ],
        do: [
          'Agrupar entregas en dos rutas fijas semanales (martes y viernes) para reducir costo de envío unitario.',
          'Validar alianzas con 3 coworkings locales mediante degustaciones gratuitas para construir base inicial sin pauta costosa.'
        ],
        da: [
          'Mantener contrato con dos maquiladores de tueste de respaldo para evitar cuellos de botella.',
          'Ofrecer formato de entrada (suscripción 1 bolsa) y control estricto de costos fijos para proteger el punto de equilibrio.'
        ]
      },
      arranque: [
        { concepto: 'Molino comercial, balanza de precisión y selladora térmica', monto: 2200 },
        { concepto: 'Adecuación de taller, estantería y señalética básica', monto: 1100 },
        { concepto: 'Constitución, registros sanitarios y permisos municipales', monto: 650 },
        { concepto: 'Inventario inicial (café verde/tostado y 1.000 empaques)', monto: 1850 },
        { concepto: 'Identidad visual, sitio web y campaña de lanzamiento', monto: 900 },
        { concepto: 'Capital de trabajo de respaldo (colchón operativo)', monto: 1300 }
      ],
      nomina: [
        { puesto: 'Operación, empaque y despacho (tiempo completo, 1 SBU 2026)', cantidad: 1, salarioMensual: 482 },
        { puesto: 'Gestión comercial y atención a clientes (referencia ejemplo)', cantidad: 1, salarioMensual: 650 }
      ],
      costosFijosOperativos: [
        { concepto: 'Arriendo de taller/bodega y servicios básicos', monto: 480 },
        { concepto: 'Software (tienda, facturación electrónica, CRM)', monto: 95 },
        { concepto: 'Marketing digital mensual y degustaciones', monto: 260 },
        { concepto: 'Contabilidad externa y gastos administrativos', monto: 145 }
      ],
      economiaUnitaria: {
        precioUnitario: 12.0,
        costoVariableUnitario: 5.4
      },
      unidadesMensuales: [240, 280, 320, 360, 410, 450, 490, 520, 550, 580, 610, 650],
      asistenteRampa: {
        unidadesMes1: 240,
        crecimientoMensualPct: 9.5
      },
      escenariosConfig: {
        pesimista: {
          clave: 'pesimista',
          nombre: 'Pesimista',
          multUnidades: 0.75,
          multPrecio: 1.0,
          multCostoVar: 1.05,
          multCostoFijo: 1.05
        },
        base: {
          clave: 'base',
          nombre: 'Base',
          multUnidades: 1.0,
          multPrecio: 1.0,
          multCostoVar: 1.0,
          multCostoFijo: 1.0
        },
        optimista: {
          clave: 'optimista',
          nombre: 'Optimista',
          multUnidades: 1.25,
          multPrecio: 1.0,
          multCostoVar: 0.95,
          multCostoFijo: 1.0
        }
      },
      escenarioActivo: 'base'
    };
  }

  function crearPlanEnBlanco(perfilId) {
    const pid = PERFILES_TRIBUTARIOS[perfilId] ? perfilId : 'ecuador';
    const p = PERFILES_TRIBUTARIOS[pid];
    return {
      version: 1,
      esEjemploFicticio: false,
      meta: {
        nombreProyecto: 'Mi Plan de Negocio',
        subtitulo: 'Describe brevemente tu propuesta de valor y mercado objetivo.',
        ciudadPais: p.pais,
        productoUnidad: 'Unidad / servicio principal'
      },
      perfilId: pid,
      perfilCustom: {
        moneda: p.moneda,
        simbolo: p.simbolo,
        decimales: p.decimales,
        ivaPct: p.ivaPct,
        salarioMinimo: p.salarioMinimo,
        aportePatronalPct: p.aportePatronalPct,
        aportePersonalPct: p.aportePersonalPct,
        tasaDescuentoAnualPct: p.tasaDescuentoAnualPct
      },
      canvas: {
        sociosClave: [],
        actividadesClave: [],
        recursosClave: [],
        propuestaValor: [],
        relacionesClientes: [],
        canales: [],
        segmentosClientes: [],
        estructuraCostos: [],
        fuentesIngresos: []
      },
      foda: {
        fortalezas: [],
        oportunidades: [],
        debilidades: [],
        amenazas: []
      },
      estrategias: {
        fo: [],
        fa: [],
        do: [],
        da: []
      },
      arranque: [{ concepto: 'Inversión inicial (equipos / capital de trabajo)', monto: 0 }],
      nomina: [{ puesto: 'Equipo base', cantidad: 1, salarioMensual: p.salarioMinimo }],
      costosFijosOperativos: [{ concepto: 'Gastos operativos fijos mensuales', monto: 0 }],
      economiaUnitaria: {
        precioUnitario: 0,
        costoVariableUnitario: 0
      },
      unidadesMensuales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      asistenteRampa: {
        unidadesMes1: 0,
        crecimientoMensualPct: 0
      },
      escenariosConfig: {
        pesimista: {
          clave: 'pesimista',
          nombre: 'Pesimista',
          multUnidades: 0.75,
          multPrecio: 1.0,
          multCostoVar: 1.05,
          multCostoFijo: 1.05
        },
        base: {
          clave: 'base',
          nombre: 'Base',
          multUnidades: 1.0,
          multPrecio: 1.0,
          multCostoVar: 1.0,
          multCostoFijo: 1.0
        },
        optimista: {
          clave: 'optimista',
          nombre: 'Optimista',
          multUnidades: 1.25,
          multPrecio: 1.0,
          multCostoVar: 0.95,
          multCostoFijo: 1.0
        }
      },
      escenarioActivo: 'base'
    };
  }

  /* ============================================================================
   * 4. INTERFAZ WEB (SOLO SE EJECUTA EN NAVEGADOR)
   * ========================================================================== */

  const CANVAS_BLOQUES = [
    { key: 'sociosClave', titulo: 'Socios clave', area: 'socios', pista: 'Proveedores, alianzas estratégicas, maquila' },
    { key: 'actividadesClave', titulo: 'Actividades clave', area: 'actividades', pista: 'Producción, logística, atención, ventas' },
    { key: 'recursosClave', titulo: 'Recursos clave', area: 'recursos', pista: 'Equipos, marca, capital, talento' },
    { key: 'propuestaValor', titulo: 'Propuesta de valor', area: 'propuesta', pista: 'Problema que resuelves y diferenciador' },
    { key: 'relacionesClientes', titulo: 'Relaciones con clientes', area: 'relaciones', pista: 'Autoservicio, comunidad, asesoría' },
    { key: 'canales', titulo: 'Canales', area: 'canales', pista: 'Cómo descubren, compran y reciben' },
    { key: 'segmentosClientes', titulo: 'Segmentos de clientes', area: 'segmentos', pista: '¿Quién paga y qué perfil tiene?' },
    { key: 'estructuraCostos', titulo: 'Estructura de costos', area: 'costos', pista: 'Costos fijos, variables y nómina' },
    { key: 'fuentesIngresos', titulo: 'Fuentes de ingresos', area: 'ingresos', pista: 'Suscripción, venta directa, licencias' }
  ];

  const FODA_BLOQUES = [
    { key: 'fortalezas', titulo: 'Fortalezas (F)', sub: 'Factores internos positivos', clase: 'foda-f' },
    { key: 'oportunidades', titulo: 'Oportunidades (O)', sub: 'Factores externos favorables', clase: 'foda-o' },
    { key: 'debilidades', titulo: 'Debilidades (D)', sub: 'Limitaciones internas a resolver', clase: 'foda-d' },
    { key: 'amenazas', titulo: 'Amenazas (A)', sub: 'Riesgos externos del entorno', clase: 'foda-a' }
  ];

  const ESTRATEGIAS_BLOQUES = [
    { key: 'fo', titulo: 'Estrategias FO (Ofensivas)', sub: 'Fortalezas × Oportunidades: crecer y capitalizar ventajas', clase: 'est-fo' },
    { key: 'fa', titulo: 'Estrategias FA (Defensivas)', sub: 'Fortalezas × Amenazas: protegerse con capacidades propias', clase: 'est-fa' },
    { key: 'do', titulo: 'Estrategias DO (Reorientación)', sub: 'Debilidades × Oportunidades: corregir brechas usando el entorno', clase: 'est-do' },
    { key: 'da', titulo: 'Estrategias DA (Supervivencia)', sub: 'Debilidades × Amenazas: reducir exposición y contingencias', clase: 'est-da' }
  ];

  function escaparHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatearMoneda(valor, perfilCustom) {
    if (valor === null || valor === undefined || !Number.isFinite(valor)) return '—';
    const dec = typeof perfilCustom.decimales === 'number' ? perfilCustom.decimales : 2;
    const signo = valor < 0 ? '-' : '';
    const abs = Math.abs(valor);
    const num = abs.toLocaleString('es-EC', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
    return signo + (perfilCustom.simbolo || '$') + num;
  }

  function formatearNumero(valor, decimales) {
    if (valor === null || valor === undefined || !Number.isFinite(valor)) return '—';
    const dec = typeof decimales === 'number' ? decimales : 2;
    return valor.toLocaleString('es-EC', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function formatearPct(valorDecimal, decimales) {
    if (valorDecimal === null || valorDecimal === undefined || !Number.isFinite(valorDecimal)) {
      return 'N/D';
    }
    return formatearNumero(valorDecimal * 100, typeof decimales === 'number' ? decimales : 2) + ' %';
  }

  function iniciarAplicacion() {
    if (typeof document === 'undefined') return;

    let estado = cargarEstado();

    function cargarEstado() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.meta && parsed.canvas && parsed.foda && parsed.estrategias) {
            return parsed;
          }
        }
      } catch (_e) {
        // Si localStorage falla o está corrupto, usar ejemplo ficticio.
      }
      return crearEjemploFicticio();
    }

    function guardarEstado() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
        const badge = document.getElementById('estado-guardado');
        if (badge) {
          const ahora = new Date();
          const hh = String(ahora.getHours()).padStart(2, '0');
          const mm = String(ahora.getMinutes()).padStart(2, '0');
          const ss = String(ahora.getSeconds()).padStart(2, '0');
          badge.textContent = 'Guardado localmente · ' + hh + ':' + mm + ':' + ss;
        }
      } catch (_e) {
        const badge = document.getElementById('estado-guardado');
        if (badge) badge.textContent = 'No se pudo guardar en localStorage';
      }
    }

    /* ----- Tema claro / oscuro ----- */
    function aplicarTema(tema) {
      document.documentElement.setAttribute('data-theme', tema);
      const btn = document.getElementById('btn-tema');
      if (btn) {
        const esOscuro = tema === 'dark';
        btn.setAttribute('aria-pressed', esOscuro ? 'true' : 'false');
        btn.textContent = esOscuro ? 'Modo claro' : 'Modo oscuro';
      }
    }

    function inicializarTema() {
      let tema = null;
      try {
        tema = localStorage.getItem(THEME_KEY);
      } catch (_e) {
        tema = null;
      }
      if (!tema) {
        const prefiereOscuro =
          window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        tema = prefiereOscuro ? 'dark' : 'light';
      }
      aplicarTema(tema);
    }

    /* ----- Cálculos derivados del estado actual ----- */
    function calcularModeloCompleto() {
      const inversionInicial = (estado.arranque || []).reduce(function (acc, item) {
        return acc + Math.max(0, Number(item.monto) || 0);
      }, 0);

      const nomina = calcularCostoNominaMensual(
        estado.nomina,
        estado.perfilCustom.aportePatronalPct,
        estado.perfilCustom.aportePersonalPct
      );

      const costosFijosOp = (estado.costosFijosOperativos || []).reduce(function (acc, item) {
        return acc + Math.max(0, Number(item.monto) || 0);
      }, 0);

      const costosFijosTotales = costosFijosOp + nomina.costoTotalEmpleador;

      const baseParams = {
        inversionInicial: inversionInicial,
        precioUnitario: Math.max(0, Number(estado.economiaUnitaria.precioUnitario) || 0),
        costoVariableUnitario: Math.max(0, Number(estado.economiaUnitaria.costoVariableUnitario) || 0),
        costosFijosMensuales: costosFijosTotales,
        unidadesMensuales: estado.unidadesMensuales,
        ivaPct: Math.max(0, Number(estado.perfilCustom.ivaPct) || 0),
        tasaDescuentoAnualPct: Number(estado.perfilCustom.tasaDescuentoAnualPct) || 0
      };

      const escenarios = calcularEscenarios(baseParams, estado.escenariosConfig);
      const claveActiva = escenarios[estado.escenarioActivo] ? estado.escenarioActivo : 'base';

      return {
        inversionInicial: inversionInicial,
        nomina: nomina,
        costosFijosOp: costosFijosOp,
        costosFijosTotales: costosFijosTotales,
        baseParams: baseParams,
        escenarios: escenarios,
        activo: escenarios[claveActiva],
        claveActiva: claveActiva
      };
    }

    /* ----- Renderers de secciones ----- */
    function renderCabeceraYBanner() {
      const inpNombre = document.getElementById('inp-nombre-proyecto');
      const inpSub = document.getElementById('inp-subtitulo-proyecto');
      const inpCiudad = document.getElementById('inp-ciudad-proyecto');
      const inpProd = document.getElementById('inp-producto-unidad');

      if (inpNombre && document.activeElement !== inpNombre) inpNombre.value = estado.meta.nombreProyecto || '';
      if (inpSub && document.activeElement !== inpSub) inpSub.value = estado.meta.subtitulo || '';
      if (inpCiudad && document.activeElement !== inpCiudad) inpCiudad.value = estado.meta.ciudadPais || '';
      if (inpProd && document.activeElement !== inpProd) inpProd.value = estado.meta.productoUnidad || '';

      const banner = document.getElementById('banner-ficticio');
      const badgeTop = document.getElementById('badge-ficticio-top');
      if (banner) banner.hidden = !estado.esEjemploFicticio;
      if (badgeTop) badgeTop.hidden = !estado.esEjemploFicticio;
    }

    function renderPerfilTributario() {
      const select = document.getElementById('sel-perfil');
      if (select) {
        if (select.options.length === 0) {
          Object.keys(PERFILES_TRIBUTARIOS).forEach(function (key) {
            const p = PERFILES_TRIBUTARIOS[key];
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = p.nombre;
            select.appendChild(opt);
          });
        }
        select.value = estado.perfilId;
      }

      const preset = PERFILES_TRIBUTARIOS[estado.perfilId] || PERFILES_TRIBUTARIOS.ecuador;
      const pc = estado.perfilCustom;

      const campos = [
        ['inp-moneda', pc.moneda],
        ['inp-iva', pc.ivaPct],
        ['inp-salario-minimo', pc.salarioMinimo],
        ['inp-aporte-patronal', pc.aportePatronalPct],
        ['inp-aporte-personal', pc.aportePersonalPct],
        ['inp-tasa-descuento', pc.tasaDescuentoAnualPct]
      ];
      campos.forEach(function (par) {
        const el = document.getElementById(par[0]);
        if (el && document.activeElement !== el) {
          el.value = par[1];
        }
      });

      const lblIva = document.getElementById('lbl-iva');
      const lblSal = document.getElementById('lbl-salario-minimo');
      const lblPat = document.getElementById('lbl-aporte-patronal');
      const lblPer = document.getElementById('lbl-aporte-personal');
      if (lblIva) lblIva.textContent = preset.etiquetaImpuesto + ' (%)';
      if (lblSal) lblSal.textContent = preset.etiquetaSalario + ' (' + pc.moneda + ')';
      if (lblPat) lblPat.textContent = preset.etiquetaPatronal + ' (%)';
      if (lblPer) lblPer.textContent = preset.etiquetaPersonal + ' (%)';

      const cajaNotas = document.getElementById('notas-perfil');
      if (cajaNotas) {
        const badgeTipo = preset.esGenericoEditable
          ? '<span class="pill pill-warn">Perfil genérico editable (ejemplo)</span>'
          : '<span class="pill pill-ok">Preset con fuentes oficiales 2026</span>';
        const badgeTasa = preset.tasaDescuentoEsOficial
          ? '<span class="pill pill-ok">Tasa descuento: techo oficial BCE nov-2026</span>'
          : '<span class="pill pill-warn">Tasa descuento: ejemplo editable (no oficial)</span>';

        const listaFuentes = preset.fuentes
          .map(function (f) {
            const enlace = f.url
              ? ' — <a href="' + escaparHtml(f.url) + '" target="_blank" rel="noopener noreferrer">' + escaparHtml(f.url) + '</a>'
              : '';
            return (
              '<li><strong>' +
              escaparHtml(f.concepto) +
              '</strong> (' +
              escaparHtml(f.entidad) +
              ' · ' +
              escaparHtml(f.norma) +
              ' · <em>' +
              escaparHtml(f.fechaCorte) +
              '</em>): ' +
              escaparHtml(f.cita) +
              enlace +
              '</li>'
            );
          })
          .join('');

        cajaNotas.innerHTML =
          '<div class="pill-row">' +
          badgeTipo +
          badgeTasa +
          '</div>' +
          '<p class="meta-note"><strong>Alcance laboral/tributario:</strong> ' +
          escaparHtml(preset.notaAlcance) +
          '</p>' +
          '<p class="meta-note"><strong>Tasa de descuento (VAN):</strong> ' +
          escaparHtml(preset.notaTasaDescuento) +
          '</p>' +
          '<details class="fuentes-details" open>' +
          '<summary>Fuentes verificables y fechas de corte (' +
          preset.fuentes.length +
          ')</summary>' +
          '<ul class="fuentes-list">' +
          listaFuentes +
          '</ul>' +
          '</details>';
      }
    }

    function renderListaEditable(contenedorId, bloques, objetoDatos, seccionNombre, claseGrid) {
      const cont = document.getElementById(contenedorId);
      if (!cont) return;

      cont.className = claseGrid;
      cont.innerHTML = bloques
        .map(function (b) {
          const items = Array.isArray(objetoDatos[b.key]) ? objetoDatos[b.key] : [];
          const itemsHtml = items
            .map(function (texto, idx) {
              return (
                '<li class="note-item">' +
                '<textarea class="note-input" rows="2" aria-label="' +
                escaparHtml(b.titulo + ' ítem ' + (idx + 1)) +
                '" data-section="' +
                seccionNombre +
                '" data-key="' +
                b.key +
                '" data-index="' +
                idx +
                '">' +
                escaparHtml(texto) +
                '</textarea>' +
                '<button type="button" class="btn-icon-del no-print" title="Eliminar ítem" aria-label="Eliminar ítem de ' +
                escaparHtml(b.titulo) +
                '" data-del-section="' +
                seccionNombre +
                '" data-del-key="' +
                b.key +
                '" data-del-index="' +
                idx +
                '">×</button>' +
                '</li>'
              );
            })
            .join('');

          const extraClass = b.clase ? ' ' + b.clase : '';
          const areaStyle = b.area ? ' style="grid-area:' + b.area + '"' : '';

          return (
            '<article class="board-card' +
            extraClass +
            '"' +
            areaStyle +
            '>' +
            '<header class="board-card-head">' +
            '<div>' +
            '<h3>' +
            escaparHtml(b.titulo) +
            '</h3>' +
            (b.sub || b.pista ? '<p class="board-hint">' + escaparHtml(b.sub || b.pista) + '</p>' : '') +
            '</div>' +
            '<span class="count-chip">' +
            items.length +
            '</span>' +
            '</header>' +
            '<ul class="note-list">' +
            (itemsHtml || '<li class="empty-hint">Sin elementos todavía.</li>') +
            '</ul>' +
            '<button type="button" class="btn-add-mini no-print" data-add-section="' +
            seccionNombre +
            '" data-add-key="' +
            b.key +
            '">+ Agregar</button>' +
            '</article>'
          );
        })
        .join('');
    }

    function renderTablasFinancieras(modelo) {
      const pc = estado.perfilCustom;

      // 1) Tabla de presupuesto de arranque
      const tbodyArr = document.getElementById('tbody-arranque');
      if (tbodyArr) {
        tbodyArr.innerHTML = estado.arranque
          .map(function (item, idx) {
            return (
              '<tr>' +
              '<td><input type="text" class="tbl-input" aria-label="Concepto inversión ' +
              (idx + 1) +
              '" data-arr-field="concepto" data-idx="' +
              idx +
              '" value="' +
              escaparHtml(item.concepto) +
              '"></td>' +
              '<td class="num-col"><input type="number" step="any" min="0" class="tbl-input num-input" aria-label="Monto inversión ' +
              (idx + 1) +
              '" data-arr-field="monto" data-idx="' +
              idx +
              '" value="' +
              (Number(item.monto) || 0) +
              '"></td>' +
              '<td class="action-col no-print"><button type="button" class="btn-icon-del" aria-label="Eliminar rubro" data-del-arr="' +
              idx +
              '">×</button></td>' +
              '</tr>'
            );
          })
          .join('');
      }
      const totalArrEl = document.getElementById('total-arranque');
      if (totalArrEl) totalArrEl.textContent = formatearMoneda(modelo.inversionInicial, pc);

      // 2) Tabla de nómina mensual
      const tbodyNom = document.getElementById('tbody-nomina');
      if (tbodyNom) {
        tbodyNom.innerHTML = estado.nomina
          .map(function (item, idx) {
            const det = modelo.nomina.detalle[idx] || { aportePatronal: 0, costoTotalEmpleador: 0 };
            return (
              '<tr>' +
              '<td><input type="text" class="tbl-input" aria-label="Puesto ' +
              (idx + 1) +
              '" data-nom-field="puesto" data-idx="' +
              idx +
              '" value="' +
              escaparHtml(item.puesto) +
              '"></td>' +
              '<td class="num-col"><input type="number" step="1" min="0" class="tbl-input num-input" aria-label="Cantidad personas ' +
              (idx + 1) +
              '" data-nom-field="cantidad" data-idx="' +
              idx +
              '" value="' +
              (Number(item.cantidad) || 0) +
              '"></td>' +
              '<td class="num-col"><input type="number" step="any" min="0" class="tbl-input num-input" aria-label="Salario mensual ' +
              (idx + 1) +
              '" data-nom-field="salarioMensual" data-idx="' +
              idx +
              '" value="' +
              (Number(item.salarioMensual) || 0) +
              '"></td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(det.aportePatronal, pc) +
              '</td>' +
              '<td class="num-col tabular"><strong>' +
              formatearMoneda(det.costoTotalEmpleador, pc) +
              '</strong></td>' +
              '<td class="action-col no-print"><button type="button" class="btn-icon-del" aria-label="Eliminar puesto" data-del-nom="' +
              idx +
              '">×</button></td>' +
              '</tr>'
            );
          })
          .join('');
      }
      const resNom = document.getElementById('resumen-nomina');
      if (resNom) {
        resNom.innerHTML =
          '<span>Sueldos brutos: <strong>' +
          formatearMoneda(modelo.nomina.sueldoBrutoTotal, pc) +
          '</strong></span>' +
          '<span>Carga patronal (' +
          formatearNumero(pc.aportePatronalPct, 2) +
          ' %): <strong>' +
          formatearMoneda(modelo.nomina.aportePatronalTotal, pc) +
          '</strong></span>' +
          '<span>Costo total empleador: <strong>' +
          formatearMoneda(modelo.nomina.costoTotalEmpleador, pc) +
          '</strong></span>' +
          '<span class="muted-inline">Aporte trabajador informativo (' +
          formatearNumero(pc.aportePersonalPct, 2) +
          ' %): ' +
          formatearMoneda(modelo.nomina.aportePersonalTotal, pc) +
          '</span>';
      }

      // 3) Tabla de costos fijos operativos
      const tbodyCf = document.getElementById('tbody-costos-fijos');
      if (tbodyCf) {
        tbodyCf.innerHTML = estado.costosFijosOperativos
          .map(function (item, idx) {
            return (
              '<tr>' +
              '<td><input type="text" class="tbl-input" aria-label="Costo fijo ' +
              (idx + 1) +
              '" data-cf-field="concepto" data-idx="' +
              idx +
              '" value="' +
              escaparHtml(item.concepto) +
              '"></td>' +
              '<td class="num-col"><input type="number" step="any" min="0" class="tbl-input num-input" aria-label="Monto mensual ' +
              (idx + 1) +
              '" data-cf-field="monto" data-idx="' +
              idx +
              '" value="' +
              (Number(item.monto) || 0) +
              '"></td>' +
              '<td class="action-col no-print"><button type="button" class="btn-icon-del" aria-label="Eliminar costo fijo" data-del-cf="' +
              idx +
              '">×</button></td>' +
              '</tr>'
            );
          })
          .join('');
      }
      const totalCfOp = document.getElementById('total-cf-operativos');
      const totalCfGlobal = document.getElementById('total-cf-global');
      if (totalCfOp) totalCfOp.textContent = formatearMoneda(modelo.costosFijosOp, pc);
      if (totalCfGlobal) totalCfGlobal.textContent = formatearMoneda(modelo.costosFijosTotales, pc);

      // 4) Economía unitaria + PVP con IVA
      const inpPrecio = document.getElementById('inp-precio-unitario');
      const inpCv = document.getElementById('inp-costo-variable');
      if (inpPrecio && document.activeElement !== inpPrecio) {
        inpPrecio.value = estado.economiaUnitaria.precioUnitario;
      }
      if (inpCv && document.activeElement !== inpCv) {
        inpCv.value = estado.economiaUnitaria.costoVariableUnitario;
      }

      const pvpConIva =
        (Number(estado.economiaUnitaria.precioUnitario) || 0) * (1 + (Number(pc.ivaPct) || 0) / 100);
      const pvpEl = document.getElementById('pvp-con-iva');
      if (pvpEl) {
        pvpEl.textContent =
          'PVP referencial con impuesto (' +
          formatearNumero(pc.ivaPct, 2) +
          ' %): ' +
          formatearMoneda(pvpConIva, pc);
      }

      const inpRampaIni = document.getElementById('inp-rampa-inicial');
      const inpRampaCrec = document.getElementById('inp-rampa-crecimiento');
      if (inpRampaIni && document.activeElement !== inpRampaIni) {
        inpRampaIni.value = estado.asistenteRampa.unidadesMes1;
      }
      if (inpRampaCrec && document.activeElement !== inpRampaCrec) {
        inpRampaCrec.value = estado.asistenteRampa.crecimientoMensualPct;
      }
    }

    function renderResultadosYFlujo(modelo) {
      const pc = estado.perfilCustom;
      const peBase = modelo.escenarios.base.puntoEquilibrio;
      const activo = modelo.activo;
      const flujo = activo.flujo;

      // KPIs Punto de Equilibrio (Base)
      const kpiPe = document.getElementById('kpi-punto-equilibrio');
      if (kpiPe) {
        const mcUnit = formatearMoneda(peBase.margenContribucionUnitario, pc);
        const mcPct = formatearPct(peBase.razonMargenContribucion, 1);
        const peU = peBase.viable
          ? formatearNumero(peBase.unidadesRedondeadas, 0) + ' u/mes'
          : 'No viable (margen ≤ 0)';
        const peV = peBase.viable ? formatearMoneda(peBase.ventasEquilibrio, pc) : '—';

        kpiPe.innerHTML =
          '<div class="kpi-card"><span class="kpi-label">Margen de contribución unitario</span><strong class="kpi-value">' +
          mcUnit +
          '</strong><span class="kpi-sub">Razón de margen: ' +
          mcPct +
          '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Costos fijos totales / mes</span><strong class="kpi-value">' +
          formatearMoneda(modelo.costosFijosTotales, pc) +
          '</strong><span class="kpi-sub">Operativos + nómina con carga patronal</span></div>' +
          '<div class="kpi-card kpi-accent"><span class="kpi-label">Punto de equilibrio (unidades)</span><strong class="kpi-value">' +
          peU +
          '</strong><span class="kpi-sub">Exacto: ' +
          (peBase.viable ? formatearNumero(peBase.unidadesExactas, 2) + ' u' : 'revisa precio/costo') +
          '</span></div>' +
          '<div class="kpi-card kpi-accent"><span class="kpi-label">Punto de equilibrio (ventas netas)</span><strong class="kpi-value">' +
          peV +
          '</strong><span class="kpi-sub">Ventas mensuales netas sin IVA</span></div>';
      }

      // Gráfico SVG Punto de Equilibrio
      renderSvgEquilibrio(peBase, modelo.baseParams, pc);

      // Selector de escenario activo para la tabla de flujo 12 meses
      const btnsEsc = document.querySelectorAll('[data-ver-escenario]');
      btnsEsc.forEach(function (b) {
        const esAct = b.getAttribute('data-ver-escenario') === modelo.claveActiva;
        b.classList.toggle('is-active', esAct);
        b.setAttribute('aria-pressed', esAct ? 'true' : 'false');
      });

      const notaEsc = document.getElementById('nota-escenario-flujo');
      if (notaEsc) {
        if (modelo.claveActiva === 'base') {
          notaEsc.textContent =
            'Mostrando escenario Base. Puedes editar las unidades vendidas de cada mes directamente en la tabla.';
        } else {
          notaEsc.textContent =
            'Mostrando escenario ' +
            activo.config.nombre +
            ' (multiplicadores aplicados sobre el escenario Base). Para editar unidades base, vuelve a la pestaña Base.';
        }
      }

      // KPIs de Evaluación Financiera (12 meses) del escenario activo
      const kpiFin = document.getElementById('kpi-evaluacion-financiera');
      if (kpiFin) {
        const vanClass = flujo.van >= 0 ? 'kpi-pos' : 'kpi-neg';
        const paybackTxt =
          flujo.paybackMes === null
            ? '> 12 meses'
            : flujo.paybackMes === 0
              ? 'Inmediato (I₀ = 0)'
              : 'Mes ' + flujo.paybackMes + ' (' + formatearNumero(flujo.paybackExacto, 2) + ' m)';
        const tirMensualTxt = flujo.tirMensual !== null ? formatearPct(flujo.tirMensual, 2) + ' /mes' : 'N/D';
        const tirAnualTxt =
          flujo.tirAnualEquivalente !== null
            ? 'Anual equiv.: ' + formatearPct(flujo.tirAnualEquivalente, 1)
            : 'Sin raíz en horizonte 12 m';

        kpiFin.innerHTML =
          '<div class="kpi-card"><span class="kpi-label">Inversión inicial (I₀)</span><strong class="kpi-value">' +
          formatearMoneda(flujo.inversionInicial, pc) +
          '</strong><span class="kpi-sub">Presupuesto de arranque</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Flujo acumulado Mes 12</span><strong class="kpi-value">' +
          formatearMoneda(flujo.totales.flujoAcumuladoFinal, pc) +
          '</strong><span class="kpi-sub">Utilidad op. 12 m: ' +
          formatearMoneda(flujo.totales.flujoOperativo, pc) +
          '</span></div>' +
          '<div class="kpi-card ' +
          vanClass +
          '"><span class="kpi-label">VAN simple (12 meses)</span><strong class="kpi-value">' +
          formatearMoneda(flujo.van, pc) +
          '</strong><span class="kpi-sub">Tasa desc.: ' +
          formatearNumero(flujo.tasaDescuentoAnualPct, 2) +
          ' % EA (' +
          formatearPct(flujo.tasaDescuentoMensual, 3) +
          '/mes)</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">TIR simple (12 meses)</span><strong class="kpi-value">' +
          tirMensualTxt +
          '</strong><span class="kpi-sub">' +
          tirAnualTxt +
          '</span></div>' +
          '<div class="kpi-card"><span class="kpi-label">Recuperación simple (Payback)</span><strong class="kpi-value">' +
          paybackTxt +
          '</strong><span class="kpi-sub">IVA neto 12 m (info): ' +
          formatearMoneda(flujo.totales.ivaNeto, pc) +
          '</span></div>';
      }

      // Tabla de flujo de caja 12 meses
      const tbodyFlujo = document.getElementById('tbody-flujo-12m');
      if (tbodyFlujo) {
        const esBase = modelo.claveActiva === 'base';
        const filas = flujo.meses
          .map(function (m, idx) {
            const celdaUnidades = esBase
              ? '<input type="number" step="1" min="0" class="tbl-input num-input compact-num" aria-label="Unidades Mes ' +
                m.mes +
                '" data-mes-unidades="' +
                idx +
                '" value="' +
                Math.round(m.unidades) +
                '">'
              : formatearNumero(m.unidades, 0);

            const clsOp = m.flujoOperativo >= 0 ? 'val-pos' : 'val-neg';
            const clsAc = m.flujoAcumulado >= 0 ? 'val-pos' : 'val-neg';

            return (
              '<tr>' +
              '<td><strong>Mes ' +
              m.mes +
              '</strong></td>' +
              '<td class="num-col tabular">' +
              celdaUnidades +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(m.ingresos, pc) +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(m.costosVariables, pc) +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(m.costosFijos, pc) +
              '</td>' +
              '<td class="num-col tabular ' +
              clsOp +
              '">' +
              formatearMoneda(m.flujoOperativo, pc) +
              '</td>' +
              '<td class="num-col tabular ' +
              clsAc +
              '"><strong>' +
              formatearMoneda(m.flujoAcumulado, pc) +
              '</strong></td>' +
              '<td class="num-col tabular muted-col">' +
              formatearMoneda(m.ivaNeto, pc) +
              '</td>' +
              '</tr>'
            );
          })
          .join('');

        tbodyFlujo.innerHTML = filas;
      }

      const tfootFlujo = document.getElementById('tfoot-flujo-12m');
      if (tfootFlujo) {
        const tot = flujo.totales;
        tfootFlujo.innerHTML =
          '<tr>' +
          '<th>Total 12 meses</th>' +
          '<th class="num-col tabular">' +
          formatearNumero(tot.unidades, 0) +
          '</th>' +
          '<th class="num-col tabular">' +
          formatearMoneda(tot.ingresos, pc) +
          '</th>' +
          '<th class="num-col tabular">' +
          formatearMoneda(tot.costosVariables, pc) +
          '</th>' +
          '<th class="num-col tabular">' +
          formatearMoneda(tot.costosFijos, pc) +
          '</th>' +
          '<th class="num-col tabular">' +
          formatearMoneda(tot.flujoOperativo, pc) +
          '</th>' +
          '<th class="num-col tabular">' +
          formatearMoneda(tot.flujoAcumuladoFinal, pc) +
          '</th>' +
          '<th class="num-col tabular muted-col">' +
          formatearMoneda(tot.ivaNeto, pc) +
          '</th>' +
          '</tr>';
      }

      // Gráfico SVG Flujo de Caja 12 meses
      renderSvgFlujoCaja(flujo, pc);
    }

    function renderEscenarios(modelo) {
      const pc = estado.perfilCustom;
      const claves = ['pesimista', 'base', 'optimista'];

      // Inputs de multiplicadores
      const contMult = document.getElementById('config-escenarios-grid');
      if (contMult) {
        contMult.innerHTML = claves
          .map(function (k) {
            const c = estado.escenariosConfig[k];
            const disabled = k === 'base' ? ' disabled' : '';
            return (
              '<div class="scenario-config-card scenario-' +
              k +
              '">' +
              '<h4>' +
              escaparHtml(c.nombre) +
              (k === 'base' ? ' <span class="pill">Referencia 100 %</span>' : ' <span class="pill pill-warn">Supuesto editable</span>') +
              '</h4>' +
              '<div class="mini-fields">' +
              '<label>Ventas (%)<input type="number" step="1" min="0" max="300" data-esc-key="' +
              k +
              '" data-esc-field="multUnidades" value="' +
              Math.round(c.multUnidades * 100) +
              '"' +
              disabled +
              '></label>' +
              '<label>Costo variable (%)<input type="number" step="1" min="0" max="300" data-esc-key="' +
              k +
              '" data-esc-field="multCostoVar" value="' +
              Math.round(c.multCostoVar * 100) +
              '"' +
              disabled +
              '></label>' +
              '<label>Costos fijos (%)<input type="number" step="1" min="0" max="300" data-esc-key="' +
              k +
              '" data-esc-field="multCostoFijo" value="' +
              Math.round(c.multCostoFijo * 100) +
              '"' +
              disabled +
              '></label>' +
              '</div>' +
              '</div>'
            );
          })
          .join('');
      }

      // Tabla comparativa de escenarios
      const tbodyEsc = document.getElementById('tbody-escenarios');
      if (tbodyEsc) {
        tbodyEsc.innerHTML = claves
          .map(function (k) {
            const e = modelo.escenarios[k];
            const pe = e.puntoEquilibrio;
            const fl = e.flujo;
            const vanCls = fl.van >= 0 ? 'val-pos' : 'val-neg';
            const payback =
              fl.paybackMes === null
                ? '> 12 meses'
                : fl.paybackMes === 0
                  ? 'Inmediato'
                  : 'Mes ' + fl.paybackMes;
            const tirTxt =
              fl.tirMensual !== null
                ? formatearPct(fl.tirMensual, 2) + ' /m (' + formatearPct(fl.tirAnualEquivalente, 1) + ' EA)'
                : 'N/D';

            return (
              '<tr class="row-esc-' +
              k +
              '">' +
              '<td><strong>' +
              escaparHtml(e.config.nombre) +
              '</strong></td>' +
              '<td class="num-col tabular">' +
              (pe.viable ? formatearNumero(pe.unidadesRedondeadas, 0) + ' u/m' : 'No viable') +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(fl.totales.ingresos, pc) +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(fl.totales.flujoOperativo, pc) +
              '</td>' +
              '<td class="num-col tabular">' +
              formatearMoneda(fl.totales.flujoAcumuladoFinal, pc) +
              '</td>' +
              '<td class="num-col tabular">' +
              payback +
              '</td>' +
              '<td class="num-col tabular ' +
              vanCls +
              '"><strong>' +
              formatearMoneda(fl.van, pc) +
              '</strong></td>' +
              '<td class="num-col tabular">' +
              tirTxt +
              '</td>' +
              '</tr>'
            );
          })
          .join('');
      }

      renderSvgEscenarios(modelo.escenarios, pc);
    }

    /* ----- Gráficos SVG puros (cero librerías) ----- */
    function renderSvgEquilibrio(pe, baseParams, pc) {
      const box = document.getElementById('chart-equilibrio');
      if (!box) return;

      const W = 560;
      const H = 230;
      const padL = 68;
      const padR = 20;
      const padT = 20;
      const padB = 34;

      if (!pe.viable) {
        box.innerHTML =
          '<p class="chart-empty">Ingresa un precio unitario mayor al costo variable unitario para visualizar la curva de punto de equilibrio.</p>';
        return;
      }

      const maxU = Math.max(
        10,
        Math.ceil(Math.max(pe.unidadesExactas * 1.8, (baseParams.unidadesMensuales[11] || 0) * 1.15))
      );
      const maxY = Math.max(
        100,
        maxU * baseParams.precioUnitario,
        baseParams.costosFijosMensuales + maxU * baseParams.costoVariableUnitario
      );

      const xPos = function (u) {
        return padL + (u / maxU) * (W - padL - padR);
      };
      const yPos = function (y) {
        return H - padB - (y / maxY) * (H - padT - padB);
      };

      const xPe = xPos(pe.unidadesExactas);
      const yPe = yPos(pe.ventasEquilibrio);
      const yCf = yPos(baseParams.costosFijosMensuales);

      box.innerHTML =
        '<svg viewBox="0 0 ' +
        W +
        ' ' +
        H +
        '" class="chart-svg" role="img" aria-label="Gráfico de punto de equilibrio entre ingresos totales y costos totales">' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" class="axis-line" />' +
        '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" class="axis-line" />' +
        // Costos fijos (horizontal)
        '<line x1="' + padL + '" y1="' + yCf.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yCf.toFixed(1) + '" class="line-cf" />' +
        // Costos totales
        '<line x1="' + padL + '" y1="' + yCf.toFixed(1) + '" x2="' + xPos(maxU).toFixed(1) + '" y2="' + yPos(baseParams.costosFijosMensuales + maxU * baseParams.costoVariableUnitario).toFixed(1) + '" class="line-ct" />' +
        // Ingresos totales
        '<line x1="' + padL + '" y1="' + yPos(0).toFixed(1) + '" x2="' + xPos(maxU).toFixed(1) + '" y2="' + yPos(maxU * baseParams.precioUnitario).toFixed(1) + '" class="line-ing" />' +
        // Guías punto de equilibrio
        '<line x1="' + xPe.toFixed(1) + '" y1="' + yPe.toFixed(1) + '" x2="' + xPe.toFixed(1) + '" y2="' + (H - padB) + '" class="guide-line" />' +
        '<circle cx="' + xPe.toFixed(1) + '" cy="' + yPe.toFixed(1) + '" r="5" class="dot-pe" />' +
        '<text x="' + Math.min(W - 140, xPe + 8).toFixed(1) + '" y="' + Math.max(padT + 12, yPe - 8).toFixed(1) + '" class="chart-callout">PE: ' +
        escaparHtml(formatearNumero(pe.unidadesRedondeadas, 0)) + ' u</text>' +
        '<text x="' + padL + '" y="' + (H - 10) + '" class="axis-lbl">0 u</text>' +
        '<text x="' + (W - padR) + '" y="' + (H - 10) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearNumero(maxU, 0)) + ' u/mes</text>' +
        '<text x="' + (padL - 6) + '" y="' + (padT + 4) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearMoneda(maxY, pc)) + '</text>' +
        '<text x="' + (padL - 6) + '" y="' + (H - padB) + '" text-anchor="end" class="axis-lbl">0</text>' +
        '</svg>' +
        '<div class="chart-legend">' +
        '<span><i class="swatch sw-ing"></i>Ingresos totales</span>' +
        '<span><i class="swatch sw-ct"></i>Costos totales</span>' +
        '<span><i class="swatch sw-cf"></i>Costos fijos</span>' +
        '</div>';
    }

    function renderSvgFlujoCaja(flujo, pc) {
      const box = document.getElementById('chart-flujo');
      if (!box) return;

      const W = 640;
      const H = 240;
      const padL = 72;
      const padR = 18;
      const padT = 18;
      const padB = 34;

      const valores = [-flujo.inversionInicial];
      flujo.meses.forEach(function (m) {
        valores.push(m.flujoOperativo, m.flujoAcumulado);
      });
      const minV = Math.min(0, Math.min.apply(null, valores));
      const maxV = Math.max(100, Math.max.apply(null, valores));
      const rango = maxV - minV || 1;

      const yPos = function (v) {
        return padT + ((maxV - v) / rango) * (H - padT - padB);
      };
      const yZero = yPos(0);
      const stepX = (W - padL - padR) / 12;

      let barras = '';
      const puntosLinea = [];

      flujo.meses.forEach(function (m, idx) {
        const cx = padL + stepX * (idx + 0.5);
        const bw = Math.max(10, stepX * 0.45);
        const yVal = yPos(m.flujoOperativo);
        const yTop = Math.min(yZero, yVal);
        const hBar = Math.max(1, Math.abs(yVal - yZero));
        const cls = m.flujoOperativo >= 0 ? 'bar-pos' : 'bar-neg';

        barras +=
          '<rect x="' +
          (cx - bw / 2).toFixed(1) +
          '" y="' +
          yTop.toFixed(1) +
          '" width="' +
          bw.toFixed(1) +
          '" height="' +
          hBar.toFixed(1) +
          '" rx="2" class="' +
          cls +
          '" />' +
          '<text x="' +
          cx.toFixed(1) +
          '" y="' +
          (H - 12) +
          '" text-anchor="middle" class="axis-lbl">M' +
          m.mes +
          '</text>';

        puntosLinea.push(cx.toFixed(1) + ',' + yPos(m.flujoAcumulado).toFixed(1));
      });

      const dots = flujo.meses
        .map(function (m, idx) {
          const cx = padL + stepX * (idx + 0.5);
          return (
            '<circle cx="' +
            cx.toFixed(1) +
            '" cy="' +
            yPos(m.flujoAcumulado).toFixed(1) +
            '" r="3" class="dot-acum" />'
          );
        })
        .join('');

      box.innerHTML =
        '<svg viewBox="0 0 ' +
        W +
        ' ' +
        H +
        '" class="chart-svg" role="img" aria-label="Flujo operativo mensual en barras y flujo acumulado en línea para 12 meses">' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" class="axis-line" />' +
        '<line x1="' + padL + '" y1="' + yZero.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yZero.toFixed(1) + '" class="zero-line" />' +
        barras +
        '<polyline fill="none" points="' + puntosLinea.join(' ') + '" class="line-acum" />' +
        dots +
        '<text x="' + (padL - 6) + '" y="' + (padT + 4) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearMoneda(maxV, pc)) + '</text>' +
        '<text x="' + (padL - 6) + '" y="' + (yZero + 4).toFixed(1) + '" text-anchor="end" class="axis-lbl">0</text>' +
        '<text x="' + (padL - 6) + '" y="' + (H - padB) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearMoneda(minV, pc)) + '</text>' +
        '</svg>' +
        '<div class="chart-legend">' +
        '<span><i class="swatch sw-ing"></i>Flujo operativo mensual (+)</span>' +
        '<span><i class="swatch sw-neg"></i>Flujo operativo mensual (-)</span>' +
        '<span><i class="swatch sw-acum"></i>Flujo acumulado (desde −I₀)</span>' +
        '</div>';
    }

    function renderSvgEscenarios(escenarios, pc) {
      const box = document.getElementById('chart-escenarios');
      if (!box) return;

      const W = 640;
      const H = 220;
      const padL = 72;
      const padR = 20;
      const padT = 18;
      const padB = 34;

      const series = [
        { key: 'pesimista', cls: 'line-pes', data: escenarios.pesimista.flujo.meses },
        { key: 'base', cls: 'line-base', data: escenarios.base.flujo.meses },
        { key: 'optimista', cls: 'line-opt', data: escenarios.optimista.flujo.meses }
      ];

      const vals = [0];
      series.forEach(function (s) {
        s.data.forEach(function (m) {
          vals.push(m.flujoAcumulado);
        });
      });

      const minV = Math.min.apply(null, vals);
      const maxV = Math.max(100, Math.max.apply(null, vals));
      const rango = maxV - minV || 1;
      const yPos = function (v) {
        return padT + ((maxV - v) / rango) * (H - padT - padB);
      };
      const yZero = yPos(0);
      const stepX = (W - padL - padR) / 11;

      const polylines = series
        .map(function (s) {
          const pts = s.data
            .map(function (m, i) {
              return (padL + i * stepX).toFixed(1) + ',' + yPos(m.flujoAcumulado).toFixed(1);
            })
            .join(' ');
          return '<polyline fill="none" points="' + pts + '" class="' + s.cls + '" />';
        })
        .join('');

      let xLabels = '';
      for (let i = 0; i < 12; i++) {
        xLabels +=
          '<text x="' +
          (padL + i * stepX).toFixed(1) +
          '" y="' +
          (H - 10) +
          '" text-anchor="middle" class="axis-lbl">M' +
          (i + 1) +
          '</text>';
      }

      box.innerHTML =
        '<svg viewBox="0 0 ' +
        W +
        ' ' +
        H +
        '" class="chart-svg" role="img" aria-label="Comparación de flujo acumulado a 12 meses en escenarios Pesimista, Base y Optimista">' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" class="axis-line" />' +
        '<line x1="' + padL + '" y1="' + yZero.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yZero.toFixed(1) + '" class="zero-line" />' +
        polylines +
        xLabels +
        '<text x="' + (padL - 6) + '" y="' + (padT + 4) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearMoneda(maxV, pc)) + '</text>' +
        '<text x="' + (padL - 6) + '" y="' + (yZero + 4).toFixed(1) + '" text-anchor="end" class="axis-lbl">0</text>' +
        '<text x="' + (padL - 6) + '" y="' + (H - padB) + '" text-anchor="end" class="axis-lbl">' +
        escaparHtml(formatearMoneda(minV, pc)) + '</text>' +
        '</svg>' +
        '<div class="chart-legend">' +
        '<span><i class="swatch sw-neg"></i>Pesimista</span>' +
        '<span><i class="swatch sw-acum"></i>Base</span>' +
        '<span><i class="swatch sw-ing"></i>Optimista</span>' +
        '</div>';
    }

    function renderTodo() {
      const modelo = calcularModeloCompleto();
      renderCabeceraYBanner();
      renderPerfilTributario();
      renderListaEditable('canvas-grid', CANVAS_BLOQUES, estado.canvas, 'canvas', 'canvas-grid');
      renderListaEditable('foda-grid', FODA_BLOQUES, estado.foda, 'foda', 'quad-grid');
      renderListaEditable('estrategias-grid', ESTRATEGIAS_BLOQUES, estado.estrategias, 'estrategias', 'quad-grid');
      renderTablasFinancieras(modelo);
      renderResultadosYFlujo(modelo);
      renderEscenarios(modelo);
      guardarEstado();
    }

    function recalcularYRenderizarFinanzas() {
      const modelo = calcularModeloCompleto();
      renderResultadosYFlujo(modelo);
      renderEscenarios(modelo);
      // Actualizar totales de arranque, nómina y CF sin reconstruir los inputs activos
      const pc = estado.perfilCustom;
      const totalArrEl = document.getElementById('total-arranque');
      if (totalArrEl) totalArrEl.textContent = formatearMoneda(modelo.inversionInicial, pc);
      const totalCfOp = document.getElementById('total-cf-operativos');
      const totalCfGlobal = document.getElementById('total-cf-global');
      if (totalCfOp) totalCfOp.textContent = formatearMoneda(modelo.costosFijosOp, pc);
      if (totalCfGlobal) totalCfGlobal.textContent = formatearMoneda(modelo.costosFijosTotales, pc);
      const pvpEl = document.getElementById('pvp-con-iva');
      if (pvpEl) {
        const pvp = (Number(estado.economiaUnitaria.precioUnitario) || 0) * (1 + (Number(pc.ivaPct) || 0) / 100);
        pvpEl.textContent =
          'PVP referencial con impuesto (' + formatearNumero(pc.ivaPct, 2) + ' %): ' + formatearMoneda(pvp, pc);
      }
      const resNom = document.getElementById('resumen-nomina');
      if (resNom) {
        resNom.innerHTML =
          '<span>Sueldos brutos: <strong>' +
          formatearMoneda(modelo.nomina.sueldoBrutoTotal, pc) +
          '</strong></span>' +
          '<span>Carga patronal (' +
          formatearNumero(pc.aportePatronalPct, 2) +
          ' %): <strong>' +
          formatearMoneda(modelo.nomina.aportePatronalTotal, pc) +
          '</strong></span>' +
          '<span>Costo total empleador: <strong>' +
          formatearMoneda(modelo.nomina.costoTotalEmpleador, pc) +
          '</strong></span>' +
          '<span class="muted-inline">Aporte trabajador informativo (' +
          formatearNumero(pc.aportePersonalPct, 2) +
          ' %): ' +
          formatearMoneda(modelo.nomina.aportePersonalTotal, pc) +
          '</span>';
      }
      // Actualizar celdas calculadas de filas de nómina sin perder foco
      const tbodyNom = document.getElementById('tbody-nomina');
      if (tbodyNom) {
        const rows = tbodyNom.querySelectorAll('tr');
        rows.forEach(function (tr, i) {
          const det = modelo.nomina.detalle[i];
          if (det && tr.cells.length >= 5) {
            tr.cells[3].textContent = formatearMoneda(det.aportePatronal, pc);
            tr.cells[4].innerHTML = '<strong>' + formatearMoneda(det.costoTotalEmpleador, pc) + '</strong>';
          }
        });
      }
      guardarEstado();
    }

    /* ----- Eventos globales ----- */
    function vincularEventos() {
      // Botones de barra superior
      const btnTema = document.getElementById('btn-tema');
      if (btnTema) {
        btnTema.addEventListener('click', function () {
          const actual = document.documentElement.getAttribute('data-theme') || 'light';
          const siguiente = actual === 'dark' ? 'light' : 'dark';
          aplicarTema(siguiente);
          try {
            localStorage.setItem(THEME_KEY, siguiente);
          } catch (_e) {}
        });
      }

      const btnPdf = document.getElementById('btn-export-pdf');
      if (btnPdf) {
        btnPdf.addEventListener('click', function () {
          window.print();
        });
      }

      const btnEjemplo = document.getElementById('btn-cargar-ejemplo');
      if (btnEjemplo) {
        btnEjemplo.addEventListener('click', function () {
          estado = crearEjemploFicticio();
          renderTodo();
        });
      }

      const btnBlanco = document.getElementById('btn-nuevo-blanco');
      if (btnBlanco) {
        btnBlanco.addEventListener('click', function () {
          estado = crearPlanEnBlanco(estado.perfilId);
          renderTodo();
        });
      }

      const btnExportJson = document.getElementById('btn-export-json');
      if (btnExportJson) {
        btnExportJson.addEventListener('click', function () {
          const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'plan-de-negocio-canvas.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        });
      }

      const inpImportJson = document.getElementById('inp-import-json');
      if (inpImportJson) {
        inpImportJson.addEventListener('change', function (ev) {
          const file = ev.target.files && ev.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = function () {
            try {
              const parsed = JSON.parse(String(reader.result));
              if (parsed && parsed.meta && parsed.canvas && parsed.foda && parsed.estrategias) {
                estado = parsed;
                renderTodo();
              } else {
                alert('El archivo JSON no tiene el formato válido de Plan de Negocio Canvas.');
              }
            } catch (_err) {
              alert('No se pudo leer el archivo JSON.');
            }
            inpImportJson.value = '';
          };
          reader.readAsText(file);
        });
      }

      // Metadatos del proyecto
      [
        ['inp-nombre-proyecto', 'nombreProyecto'],
        ['inp-subtitulo-proyecto', 'subtitulo'],
        ['inp-ciudad-proyecto', 'ciudadPais'],
        ['inp-producto-unidad', 'productoUnidad']
      ].forEach(function (par) {
        const el = document.getElementById(par[0]);
        if (el) {
          el.addEventListener('input', function () {
            estado.meta[par[1]] = el.value;
            guardarEstado();
          });
        }
      });

      // Selector de preset tributario/laboral
      const selPerfil = document.getElementById('sel-perfil');
      if (selPerfil) {
        selPerfil.addEventListener('change', function () {
          const pid = selPerfil.value;
          const preset = PERFILES_TRIBUTARIOS[pid];
          if (!preset) return;
          estado.perfilId = pid;
          estado.perfilCustom = {
            moneda: preset.moneda,
            simbolo: preset.simbolo,
            decimales: preset.decimales,
            ivaPct: preset.ivaPct,
            salarioMinimo: preset.salarioMinimo,
            aportePatronalPct: preset.aportePatronalPct,
            aportePersonalPct: preset.aportePersonalPct,
            tasaDescuentoAnualPct: preset.tasaDescuentoAnualPct
          };
          renderTodo();
        });
      }

      // Campos editables del perfil tributario/laboral
      const mapPerfil = {
        'inp-moneda': 'moneda',
        'inp-iva': 'ivaPct',
        'inp-salario-minimo': 'salarioMinimo',
        'inp-aporte-patronal': 'aportePatronalPct',
        'inp-aporte-personal': 'aportePersonalPct',
        'inp-tasa-descuento': 'tasaDescuentoAnualPct'
      };
      Object.keys(mapPerfil).forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', function () {
          const campo = mapPerfil[id];
          if (campo === 'moneda') {
            estado.perfilCustom.moneda = el.value.trim().toUpperCase() || 'USD';
            estado.perfilCustom.simbolo = estado.perfilCustom.moneda === 'USD' ? '$' : estado.perfilCustom.moneda + ' ';
            renderTodo();
          } else {
            estado.perfilCustom[campo] = Number(el.value) || 0;
            recalcularYRenderizarFinanzas();
          }
        });
      });

      // Delegación para Canvas, FODA y Estrategias
      document.addEventListener('input', function (ev) {
        const t = ev.target;
        if (!t) return;

        if (t.matches('textarea[data-section]')) {
          const sec = t.getAttribute('data-section');
          const key = t.getAttribute('data-key');
          const idx = Number(t.getAttribute('data-index'));
          if (estado[sec] && Array.isArray(estado[sec][key])) {
            estado[sec][key][idx] = t.value;
            guardarEstado();
          }
          return;
        }

        if (t.matches('[data-arr-field]')) {
          const field = t.getAttribute('data-arr-field');
          const idx = Number(t.getAttribute('data-idx'));
          if (estado.arranque[idx]) {
            estado.arranque[idx][field] = field === 'monto' ? Number(t.value) || 0 : t.value;
            recalcularYRenderizarFinanzas();
          }
          return;
        }

        if (t.matches('[data-nom-field]')) {
          const field = t.getAttribute('data-nom-field');
          const idx = Number(t.getAttribute('data-idx'));
          if (estado.nomina[idx]) {
            estado.nomina[idx][field] =
              field === 'puesto' ? t.value : Math.max(0, Number(t.value) || 0);
            recalcularYRenderizarFinanzas();
          }
          return;
        }

        if (t.matches('[data-cf-field]')) {
          const field = t.getAttribute('data-cf-field');
          const idx = Number(t.getAttribute('data-idx'));
          if (estado.costosFijosOperativos[idx]) {
            estado.costosFijosOperativos[idx][field] =
              field === 'monto' ? Math.max(0, Number(t.value) || 0) : t.value;
            recalcularYRenderizarFinanzas();
          }
          return;
        }

        if (t.matches('[data-mes-unidades]')) {
          const idx = Number(t.getAttribute('data-mes-unidades'));
          estado.unidadesMensuales[idx] = Math.max(0, Number(t.value) || 0);
          recalcularYRenderizarFinanzas();
          return;
        }

        if (t.matches('[data-esc-key]')) {
          const k = t.getAttribute('data-esc-key');
          const field = t.getAttribute('data-esc-field');
          if (estado.escenariosConfig[k]) {
            estado.escenariosConfig[k][field] = Math.max(0, (Number(t.value) || 0) / 100);
            const modelo = calcularModeloCompleto();
            renderResultadosYFlujo(modelo);
            // Actualizar solo tabla y SVG de escenarios sin perder foco en input
            const pc = estado.perfilCustom;
            const tbodyEsc = document.getElementById('tbody-escenarios');
            if (tbodyEsc) {
              ['pesimista', 'base', 'optimista'].forEach(function (key, rowIdx) {
                const tr = tbodyEsc.rows[rowIdx];
                const e = modelo.escenarios[key];
                if (!tr || !e) return;
                const pe = e.puntoEquilibrio;
                const fl = e.flujo;
                tr.cells[1].textContent = pe.viable ? formatearNumero(pe.unidadesRedondeadas, 0) + ' u/m' : 'No viable';
                tr.cells[2].textContent = formatearMoneda(fl.totales.ingresos, pc);
                tr.cells[3].textContent = formatearMoneda(fl.totales.flujoOperativo, pc);
                tr.cells[4].textContent = formatearMoneda(fl.totales.flujoAcumuladoFinal, pc);
                tr.cells[5].textContent =
                  fl.paybackMes === null ? '> 12 meses' : fl.paybackMes === 0 ? 'Inmediato' : 'Mes ' + fl.paybackMes;
                tr.cells[6].innerHTML = '<strong>' + formatearMoneda(fl.van, pc) + '</strong>';
                tr.cells[6].className = 'num-col tabular ' + (fl.van >= 0 ? 'val-pos' : 'val-neg');
                tr.cells[7].textContent =
                  fl.tirMensual !== null
                    ? formatearPct(fl.tirMensual, 2) + ' /m (' + formatearPct(fl.tirAnualEquivalente, 1) + ' EA)'
                    : 'N/D';
              });
            }
            renderSvgEscenarios(modelo.escenarios, pc);
            guardarEstado();
          }
        }
      });

      document.addEventListener('click', function (ev) {
        const t = ev.target;
        if (!t) return;

        const addBtn = t.closest('[data-add-section]');
        if (addBtn) {
          const sec = addBtn.getAttribute('data-add-section');
          const key = addBtn.getAttribute('data-add-key');
          if (estado[sec] && Array.isArray(estado[sec][key])) {
            estado[sec][key].push('');
            renderTodo();
            const list = document.querySelectorAll(
              'textarea[data-section="' + sec + '"][data-key="' + key + '"]'
            );
            if (list.length) list[list.length - 1].focus();
          }
          return;
        }

        const delBtn = t.closest('[data-del-section]');
        if (delBtn) {
          const sec = delBtn.getAttribute('data-del-section');
          const key = delBtn.getAttribute('data-del-key');
          const idx = Number(delBtn.getAttribute('data-del-index'));
          if (estado[sec] && Array.isArray(estado[sec][key])) {
            estado[sec][key].splice(idx, 1);
            renderTodo();
          }
          return;
        }

        const delArr = t.closest('[data-del-arr]');
        if (delArr) {
          estado.arranque.splice(Number(delArr.getAttribute('data-del-arr')), 1);
          renderTodo();
          return;
        }

        const delNom = t.closest('[data-del-nom]');
        if (delNom) {
          estado.nomina.splice(Number(delNom.getAttribute('data-del-nom')), 1);
          renderTodo();
          return;
        }

        const delCf = t.closest('[data-del-cf]');
        if (delCf) {
          estado.costosFijosOperativos.splice(Number(delCf.getAttribute('data-del-cf')), 1);
          renderTodo();
          return;
        }

        const escBtn = t.closest('[data-ver-escenario]');
        if (escBtn) {
          estado.escenarioActivo = escBtn.getAttribute('data-ver-escenario');
          renderTodo();
        }
      });

      // Botones de agregar filas financieras
      const btnAddArr = document.getElementById('btn-add-arranque');
      if (btnAddArr) {
        btnAddArr.addEventListener('click', function () {
          estado.arranque.push({ concepto: 'Nuevo rubro de arranque', monto: 0 });
          renderTodo();
        });
      }

      const btnAddNom = document.getElementById('btn-add-nomina');
      if (btnAddNom) {
        btnAddNom.addEventListener('click', function () {
          estado.nomina.push({
            puesto: 'Nuevo puesto (salario mínimo del perfil)',
            cantidad: 1,
            salarioMensual: Number(estado.perfilCustom.salarioMinimo) || 0
          });
          renderTodo();
        });
      }

      const btnAddCf = document.getElementById('btn-add-cf');
      if (btnAddCf) {
        btnAddCf.addEventListener('click', function () {
          estado.costosFijosOperativos.push({ concepto: 'Nuevo gasto fijo mensual', monto: 0 });
          renderTodo();
        });
      }

      // Economía unitaria
      const inpPrecio = document.getElementById('inp-precio-unitario');
      if (inpPrecio) {
        inpPrecio.addEventListener('input', function () {
          estado.economiaUnitaria.precioUnitario = Math.max(0, Number(inpPrecio.value) || 0);
          recalcularYRenderizarFinanzas();
        });
      }

      const inpCv = document.getElementById('inp-costo-variable');
      if (inpCv) {
        inpCv.addEventListener('input', function () {
          estado.economiaUnitaria.costoVariableUnitario = Math.max(0, Number(inpCv.value) || 0);
          recalcularYRenderizarFinanzas();
        });
      }

      // Asistente de rampa 12 meses
      const btnAplicarRampa = document.getElementById('btn-aplicar-rampa');
      if (btnAplicarRampa) {
        btnAplicarRampa.addEventListener('click', function () {
          const ini = Math.max(0, Number(document.getElementById('inp-rampa-inicial').value) || 0);
          const crec = Number(document.getElementById('inp-rampa-crecimiento').value) || 0;
          estado.asistenteRampa = { unidadesMes1: ini, crecimientoMensualPct: crec };
          estado.unidadesMensuales = generarSerieUnidades(ini, crec);
          estado.escenarioActivo = 'base';
          renderTodo();
        });
      }
    }

    inicializarTema();
    vincularEventos();
    renderTodo();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', iniciarAplicacion);
    } else {
      iniciarAplicacion();
    }
  }

  return {
    PERFILES_TRIBUTARIOS: PERFILES_TRIBUTARIOS,
    tasaAnualAMensual: tasaAnualAMensual,
    calcularCostoNominaMensual: calcularCostoNominaMensual,
    calcularPuntoEquilibrio: calcularPuntoEquilibrio,
    calcularVAN: calcularVAN,
    calcularTIR: calcularTIR,
    calcularFlujoCaja12Meses: calcularFlujoCaja12Meses,
    calcularEscenarios: calcularEscenarios,
    generarSerieUnidades: generarSerieUnidades,
    crearEjemploFicticio: crearEjemploFicticio,
    crearPlanEnBlanco: crearPlanEnBlanco
  };
});
