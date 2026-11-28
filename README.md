# Plan de negocio en una tarde (Ecuador y LATAM)

Herramienta web estática, sin frameworks ni dependencias externas, para estructurar un plan de negocio completo en una sola sesión: **Business Model Canvas** editable, **análisis FODA con matriz de estrategias cruzadas (FO/FA/DO/DA)**, **perfiles tributarios y laborales configurables con presets verificables para Ecuador y LATAM/EE. UU.**, **presupuesto de arranque**, **punto de equilibrio**, **flujo de caja proyectado a 12 meses**, **VAN/TIR simples** y **escenarios (Pesimista / Base / Optimista)**.

> **Herramienta educativa. No es asesoría financiera.**

---

## Qué incluye

1. **Ficha del proyecto y ejemplo precargado FICTICIO**
   - Viene precargada con un caso demostrativo **100 % ficticio** (*Café Sierra Viva — Tostaduría & Suscripción, Quito, Ecuador*), claramente etiquetado como **EJEMPLO FICTICIO** (sin datos de empresas reales).
   - Botones de un clic para restaurar el ejemplo ficticio, iniciar un plan en blanco o exportar/importar respaldos en JSON.
2. **Perfiles tributarios y laborales configurables (corte 2026)**
   - Presets verificables para **Ecuador (USD)**, **Colombia (COP)**, **Perú (PEN)**, **México (MXN)**, **Chile (CLP)**, **Estados Unidos (USD)** y **Modo genérico USD / LATAM (editable)**.
   - Calculadora integrada de **nómina mensual con carga patronal** que alimenta automáticamente los costos fijos mensuales del modelo.
3. **Business Model Canvas editable (9 bloques)**
   - Lienzo clásico de Osterwalder (Socios clave, Actividades clave, Recursos clave, Propuesta de valor, Relaciones con clientes, Canales, Segmentos de clientes, Estructura de costos y Fuentes de ingresos) en grilla responsive.
4. **Análisis FODA + Matriz de estrategias cruzadas (TOWS)**
   - Diagnóstico interno/externo (Fortalezas, Oportunidades, Debilidades, Amenazas) y cruce estructurado en estrategias **FO (Ofensivas)**, **FA (Defensivas)**, **DO (Reorientación)** y **DA (Supervivencia)**.
5. **Presupuesto de arranque, Punto de Equilibrio y Flujo de Caja a 12 meses**
   - Tabla editable de inversión inicial ($I_0$), costos fijos operativos, economía unitaria (precio neto sin IVA, PVP referencial con IVA y costo variable unitario).
   - Gráficos SVG puros (sin librerías externas) para Punto de Equilibrio, Flujo de Caja 12 meses y Comparativo de Escenarios.
   - Autoguardado automático en `localStorage`, modo claro/oscuro accesible y **exportación a PDF** vía `window.print()` con hoja de estilos `@media print`.

---

## Fórmulas aplicadas

- **Costo mensual de nómina (empleador):**
  $$\text{Costo Empleador} = \sum (\text{Cantidad}_i \times \text{Salario}_i) \times \left(1 + \frac{\%\text{Aporte Patronal}}{100}\right)$$
- **Punto de equilibrio operativo mensual:**
  $$MC_u = P - CV_u \qquad \%MC = \frac{MC_u}{P}$$
  $$PE_u = \left\lceil \frac{CF}{MC_u} \right\rceil \qquad PE_\$ = \frac{CF}{\%MC}$$
  *(Si $MC_u \le 0$, el modelo reporta operación no viable).*
- **Flujo de caja operativo mensual (Mes $t = 1 \dots 12$, montos netos sin IVA):**
  $$FC_t = U_t \cdot (P - CV_u) - CF$$
  $$\text{Acumulado}_0 = -I_0, \qquad \text{Acumulado}_t = \text{Acumulado}_{t-1} + FC_t$$
  *(El IVA neto estimado $\text{IVA}_{\text{ventas},t} - \text{IVA}_{\text{costos var.},t}$ se presenta en columna informativa separada para no distorsionar márgenes operativos).*
- **Conversión de tasa de descuento anual efectiva a mensual equivalente:**
  $$r_m = (1 + r_{\text{anual}})^{1/12} - 1$$
- **Valor Actual Neto (VAN) simple a 12 meses:**
  $$\text{VAN} = -I_0 + \sum_{t=1}^{12} \frac{FC_t}{(1 + r_m)^t}$$
- **Tasa Interna de Retorno (TIR) simple a 12 meses:**
  - Raíz mensual $r_m^* \in (-0{,}99,\ 100]$ tal que $\text{VAN}(r_m^*) = 0$, resuelta por cambio de signo y bisección (100 iteraciones).
  - Equivalente anual: $\text{TIR}_{\text{anual}} = (1 + r_m^*)^{12} - 1$. Si no existe cambio de signo o no hay raíz en el rango, reporta `N/D` (`null`).

---

## Fuentes oficiales verificadas (presets 2026)

| Jurisdicción | Parámetro | Valor | Norma / Entidad | Fecha de corte | URL oficial |
|---|---|---|---|---|---|
| **Ecuador (USD)** | IVA general | `15 %` | SRI — Decretos Ejecutivos N.º 198 y 470; Circular Nro. NAC-DGECCGC25-00000006 | 2025-12-26 (vigente 2026) | https://www.sri.gob.ec |
| **Ecuador (USD)** | Salario Básico Unificado (SBU) | `USD 482,00 / mes` | Ministerio del Trabajo — Acuerdo Ministerial Nro. MDT-2025-195 (R.O. Supl. 187) | 2025-12-15 (vigente desde 2026-01-01) | https://www.trabajo.gob.ec |
| **Ecuador (USD)** | Aportes IESS sector privado | `11,15 %` patronal / `9,45 %` personal (`20,60 %` total) | IESS — Resoluciones C.D. 501 y C.D. 515 *(no incluye 1 % IECE/SECAP ni décimos/fondos de reserva)* | Vigente 2026 | https://www.iess.gob.ec |
| **Ecuador (USD)** | Tasa activa efectiva máxima Productivo PYMES (ref. descuento VAN) | `9,87 %` EA *(Empresarial: `10,19 %` EA)* | Banco Central del Ecuador (BCE) — Tasas Activas Efectivas Máximas | Noviembre 2026 | https://www.bce.fin.ec |
| **Colombia (COP)** | IVA general | `19 %` | DIAN — Art. 468 Estatuto Tributario (Decreto 624 de 1989 / Ley 1819 de 2016) | Vigente 2026 | https://www.dian.gov.co |
| **Colombia (COP)** | SMMLV 2026 | `COP 1.750.905 / mes` *(auxilio transporte: `COP 249.095`)* | Ministerio del Trabajo — Decretos 1469 y 1470 de 2025; Decreto 159 de 2026 | 2026 | https://www.mintrabajo.gov.co |
| **Colombia (COP)** | Carga laboral base (exoneración Art. 114-1 ET / Ley 1607) | `16,00 %` patronal (`12 %` pensión + `4 %` caja) / `8,00 %` trabajador (`4 %` salud + `4 %` pensión) | Estatuto Tributario Art. 114-1 *(salarios < 10 SMMLV; excluye ARL `0,522 %–6,960 %` y rubros exonerados `8,5 %` salud, `2 %` SENA, `3 %` ICBF)* | Vigente 2026 | https://www.dian.gov.co |
| **Perú (PEN)** | IGV | `18 %` (`16 %` IGV + `2 %` IPM) | SUNAT — TUO Ley del IGV e ISC | Vigente 2026 | https://www.sunat.gob.pe |
| **Perú (PEN)** | Remuneración Mínima Vital (RMV) | `S/ 1.230,00 / mes` | MTPE — Decreto Supremo N.º 015-2026-TR | Vigente desde 2026-10-01 | https://www.gob.pe |
| **Perú (PEN)** | EsSalud empleador / ONP trabajador | `9,00 %` empleador *(mín. `S/ 110,70`)* / `13,00 %` ONP | SUNAT / ONP — Ley N.º 26790 y SNP | Vigente 2026 | https://www.gob.pe |
| **México (MXN)** | IVA general | `16 %` *(ZLFN estímulo `8 %`)* | SAT — Ley del IVA | Vigente 2026 | https://www.sat.gob.mx |
| **México (MXN)** | Salario Mínimo General (SMG) | `MXN 315,04 / día` *(ref. 30 días: `MXN 9.451,20`; ZLFN `440,87/día`)* | CONASAMI — Resolución DOF 2026 | Vigente desde 2026-01-01 | https://www.gob.mx/conasami |
| **México (MXN)** | Carga patronal fija base verificada | `7,00 %` (`2 %` Retiro + `5 %` INFONAVIT; IMSS suma ramos progresivos) | IMSS / INFONAVIT *(CEAV `3,150 %–7,513 %`, Invalidez y Vida `1,75 %`, Guarderías `1 %`, EyM y Riesgos de Trabajo editables)* | Vigente 2026 | https://www.imss.gob.mx |
| **Chile (CLP)** | IVA general | `19 %` | SII — Decreto Ley N.º 825 | Vigente 2026 | https://www.sii.cl |
| **Chile (CLP)** | Ingreso Mínimo Mensual (IMM 18–65 años) | `CLP 553.553 / mes` *(ene–abr 2026: `539.000`)* | Dirección del Trabajo — Ley N.º 21.830 | Vigente desde 2026-05-01 | https://www.dt.gob.cl |
| **Chile (CLP)** | Cotización empleador base verificada | `5,90 %` (`2,40 %` AFC indefinido + `3,50 %` Ley 21.735 desde ago-2026 con SIS integrado) | Subsecretaría de Previsión Social — Ley N.º 19.728 y Ley N.º 21.735 *(excluye mutualidad Ley 16.744 variable)* | Vigente desde 2026-08-01 | https://www.previsionsocial.gob.cl |
| **EE. UU. (USD)** | Impuesto federal a ventas | `0 %` *(sin IVA federal; editar sales tax estatal)* | Legislación federal | Vigente 2026 | https://www.irs.gov/taxtopics/tc751 |
| **EE. UU. (USD)** | Salario mínimo federal | `USD 7,25 / hora` *(ref. 160 h/mes: `USD 1.160,00`; sujeto a mínimos estatales)* | U.S. Department of Labor (FLSA) | Vigente 2026 | https://www.dol.gov/agencies/whd/minimum-wage |
| **EE. UU. (USD)** | FICA empleador y empleado | `7,65 %` cada parte (`6,20 %` Social Security + `1,45 %` Medicare) | IRS — Topic No. 751 / Publication 15 | Vigente 2026 | https://www.irs.gov/taxtopics/tc751 |

**Parámetros explícitamente demostrativos / editables:**
- Todos los valores del preset **Genérico USD / LATAM** (`IVA 0 %`, `salario 500`, `carga patronal 10 %`, `tasa descuento 12 %`).
- Las tasas de descuento iniciales de los presets distintos de Ecuador (`12 %` o `10 %`) están etiquetadas en la interfaz como **ejemplo editable (no oficial)**.
- Los multiplicadores de escenarios (Pesimista `75 % ventas / 105 % CV / 105 % CF`, Optimista `125 % ventas / 95 % CV / 100 % CF`) y todo el caso precargado **Café Sierra Viva (EJEMPLO FICTICIO)**.

---

## Cómo correr localmente

Al ser un sitio 100 % estático sin compilación ni dependencias:

1. Abre `index.html` directamente en tu navegador, **o**
2. Levanta un servidor HTTP local desde esta carpeta:
   ```bash
   python3 -m http.server 8000
   ```
   y visita `http://localhost:8000`.

### Ejecutar las pruebas unitarias

Con Node.js:
```bash
node tests.js
```

Con Deno (compatibilidad CommonJS):
```bash
deno run --allow-read --unstable-detect-cjs tests.js
```

El script sale con código `0` si todas las pruebas pasan y con código `1` si alguna falla.

---

## Estructura de archivos

- `index.html` — Estructura semántica y accesible de las 5 secciones del plan de negocio.
- `style.css` — Diseño responsive, modo claro/oscuro, estilos de gráficos SVG y hoja `@media print` para PDF.
- `app.js` — Presets oficiales 2026, motor financiero puro (exportable), ejemplo ficticio, gráficos SVG y persistencia en `localStorage`.
- `tests.js` — Pruebas unitarias de funciones puras con valores esperados verificados de forma independiente.
- `README.md` — Documentación, fórmulas y fuentes verificables.
- `LICENSE` — Licencia MIT.

---

Hecho por Bryan Román · [linkedin.com/in/bryan-roman-ai](https://www.linkedin.com/in/bryan-roman-ai)
