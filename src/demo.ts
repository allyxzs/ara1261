import type { ContractClauses } from "./core.ts";

export const DEMO: ContractClauses[] = [
  {
    "id": "C-201",
    "client": "Padaria Central",
    "value": 48000,
    "penalty_pct": 20,
    "payment_days": 60,
    "auto_renew": true,
    "notice_days": 120,
    "liability_cap_months": 1,
    "index": ""
  },
  {
    "id": "C-202",
    "client": "Clínica Vitta",
    "value": 126000,
    "penalty_pct": 10,
    "payment_days": 30,
    "auto_renew": false,
    "notice_days": 60,
    "liability_cap_months": 6,
    "index": "IPCA"
  },
  {
    "id": "C-203",
    "client": "TransLog Sul",
    "value": 89000,
    "penalty_pct": 15,
    "payment_days": 45,
    "auto_renew": true,
    "notice_days": 90,
    "liability_cap_months": 3,
    "index": "IGP-M"
  },
  {
    "id": "C-204",
    "client": "Hotel Serra",
    "value": 64000,
    "penalty_pct": 5,
    "payment_days": 30,
    "auto_renew": false,
    "notice_days": 30,
    "liability_cap_months": 12,
    "index": "IPCA"
  },
  {
    "id": "C-205",
    "client": "Escola Horizonte",
    "value": 37500,
    "penalty_pct": 25,
    "payment_days": 90,
    "auto_renew": true,
    "notice_days": 180,
    "liability_cap_months": 0,
    "index": ""
  },
  {
    "id": "C-206",
    "client": "Farma Boa Praça",
    "value": 97200,
    "penalty_pct": 10,
    "payment_days": 40,
    "auto_renew": true,
    "notice_days": 60,
    "liability_cap_months": 6,
    "index": "IPCA"
  }
];
