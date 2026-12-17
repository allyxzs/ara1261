<p align="center"><img src="assets/demo.gif" alt="ARA 1261 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1261 logo" width="120"></p>

# ARA 1261 — Consultor de Contratos Comerciales

**Revisión de cláusulas con sellos: dónde aprieta el contrato.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1261/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1261 diagnostica cláusulas de contratos comerciales — multa, plazo de pago, renovación automática, aviso de rescisión, tope de responsabilidad e índice de ajuste — puntuando cada contrato, contando cuellos de botella por tipo y sugiriendo movimientos concretos de renegociación por contrato.

- Mesa burdeos de revisión de cláusulas con sellos de cera: filtra riesgo alto / medio / bajo
- Contador de cuellos de botella por tipo de cláusula y sugerencias por contrato
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1261](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+ (type stripping), standard library only)

```bash
./bin/ara1261 demo
./bin/ara1261 diagnose exemplo/clausulas.json
./bin/ara1261 grafico assets/grafico.svg
./bin/ara1261 serve   # http://127.0.0.1:12610
make check
```

## Demo determinista

```text
ARA 1261 — Commercial Contract Consultant (demo, 2026-12-17)
- C-205 Escola Horizonte: score 13 (high)
    penalty: Cap the penalty at 10% and tie it to proven loss.
    payment_term: Shorten payment to 30 days or price the financing explicitly.
    auto_renewal_trap: Add a renewal reminder and cut the notice window to 60 days.
    liability_cap: Raise the liability cap to at least 6 months of fees.
    no_index: Add a price index (e.g. IPCA) so inflation does not erode the fee.
- C-201 Padaria Central: score 28 (high)
    penalty: Cap the penalty at 10% and tie it to proven loss.
    payment_term: Shorten payment to 30 days or price the financing explicitly.
    auto_renewal_trap: Add a renewal reminder and cut the notice window to 60 days.
    liability_cap: Raise the liability cap to at least 6 months of fees.
    no_index: Add a price index (e.g. IPCA) so inflation does not erode the fee.
- C-203 TransLog Sul: score 82 (low)
    penalty: Cap the penalty at 10% and tie it to proven loss.
    auto_renewal: Calendar the renewal date and review terms before it rolls.
- C-206 Farma Boa Praça: score 92 (low)
    auto_renewal: Calendar the renewal date and review terms before it rolls.
- C-202 Clínica Vitta: score 100 (low)
- C-204 Hotel Serra: score 100 (low)
average 69 · high risk 2 · bottlenecks 13 · at-risk value 85500
```

## Entrada de ejemplo

[`exemplo/clausulas.json`](exemplo/clausulas.json) — Datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1261","porta":12610}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/diagnose` | análisis principal (cuerpo JSON como el ejemplo) |

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo, el formato de la API local y la interfaz trilingüe (diccionarios EN/PT/ES con las mismas claves, selector, preferencia guardada, tres README enlazados).

## Privacidad

Funciona solo en 127.0.0.1, solo biblioteca estándar, sin red externa, sin CDN, sin telemetría. Tus números nunca salen de esta máquina.

## Límites honestos

Solo apoyo de simulación y organización: no sustituye a un contador, abogado o asesor financiero, y los datos ficticios de la demo no prueban nada sobre un negocio real. Verifica las cifras en los documentos fuente antes de decidir.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
