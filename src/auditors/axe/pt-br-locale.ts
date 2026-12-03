import ptBR from "axe-core/locales/pt_BR.json" with { type: "json" };

type AxeRuleLocale = {
  description: string;
  help: string;
};

/**
 * O locale oficial do axe-core 4.12 não traduz regras novas.
 * `aria-allowed-attr` ainda usa o texto antigo ("permitidos"), que é o inglês
 * de `aria-prohibited-attr`. Sem este overlay, os dois saem como o mesmo
 * apontamento: um em português e o outro em inglês.
 */
const ruleOverrides: Record<string, AxeRuleLocale> = {
  "aria-allowed-attr": {
    help: "Os elementos devem usar apenas atributos ARIA suportados pela sua função",
    description:
      "Certifique-se de que a função do elemento suporta os atributos ARIA utilizados",
  },
  "aria-braille-equivalent": {
    help: "Atributos aria-braille devem ter um equivalente não braille",
    description:
      "Certifique-se de que aria-braillelabel e aria-brailleroledescription tenham um equivalente não braille",
  },
  "aria-conditional-attr": {
    help: "Atributos ARIA devem ser usados conforme a função do elemento",
    description:
      "Certifique-se de que os atributos ARIA são usados como descrito na especificação da função do elemento",
  },
  "aria-deprecated-role": {
    help: "Funções ARIA obsoletas não devem ser usadas",
    description: "Certifique-se de que os elementos não usam funções obsoletas",
  },
  "aria-prohibited-attr": {
    help: "Os elementos não devem usar atributos ARIA proibidos para a sua função",
    description:
      "Certifique-se de que os atributos ARIA não são proibidos para a função de um elemento",
  },
  "aria-tab-name": {
    help: "Abas ARIA devem ter um nome acessível",
    description: "Certifique-se de que cada aba ARIA tenha um nome acessível",
  },
  "meta-refresh-no-exceptions": {
    help: "Atualização com atraso não deve ser usada",
    description:
      'Certifique-se de que <meta http-equiv="refresh"> não é usado para atualização com atraso',
  },
  "summary-name": {
    help: "Elementos summary devem ter texto discernível",
    description:
      "Certifique-se de que elementos summary tenham texto discernível",
  },
  "target-size": {
    help: "Alvos de toque devem ter 24px ou espaço suficiente",
    description:
      "Certifique-se de que os alvos de toque tenham tamanho e espaçamento suficientes",
  },
};

export const axeLocalePtBR = {
  ...ptBR,
  rules: {
    ...ptBR.rules,
    ...ruleOverrides,
  },
};
