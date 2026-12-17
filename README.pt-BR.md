<p align="center"><img src="assets/demo.gif" alt="ARA 1261 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1261 logo" width="120"></p>

# ARA 1261 — Consultor de Contratos Comerciais

**Revisão de cláusulas com selos: onde o contrato aperta.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1261/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1261 diagnostica cláusulas de contratos comerciais — multa, prazo de pagamento, renovação automática, aviso de rescisão, teto de responsabilidade e índice de reajuste — pontuando cada contrato, contando gargalos por tipo e sugerindo movimentos concretos de renegociação por contrato.

- Mesa bordô de revisão de cláusulas com selos de cera: filtre risco alto / médio / baixo
- Contador de gargalos por tipo de cláusula e sugestões por contrato
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1261](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+ (type stripping), standard library only)

```bash
./bin/ara1261 demo
./bin/ara1261 diagnose exemplo/clausulas.json
./bin/ara1261 grafico assets/grafico.svg
./bin/ara1261 serve   # http://127.0.0.1:12610
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/clausulas.json`](exemplo/clausulas.json) — Dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1261","porta":12610}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/diagnose` | análise principal (corpo JSON como o exemplo) |

## Testes

```bash
make check
```

Os testes cobrem o núcleo, o formato da API local e a interface trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor, preferência salva, três READMEs linkados).

## Privacidade

Roda só em 127.0.0.1, só biblioteca padrão, sem rede externa, sem CDN, sem telemetria. Seus números nunca saem desta máquina.

## Limites honestos

Apoio de simulação e organização apenas: não substitui contador, advogado ou consultor financeiro, e os dados fictícios da demo nada provam sobre um negócio real. Confira os números nos documentos-fonte antes de decidir.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
