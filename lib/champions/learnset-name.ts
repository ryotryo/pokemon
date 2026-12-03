export function resolveChampoutLearnsetName(showdownName: string, formKind: string): string {
  if (!/^mega(?:\s|$)/i.test(formKind)) return showdownName;
  if (/-mega(?:[-\s]?[xy])?$/i.test(showdownName)) return showdownName;

  const suffix = formKind.replace(/^mega\s*/i, "");
  return `${showdownName}-Mega${suffix ? ` ${suffix}` : ""}`;
}

// Champions Battle Data and the Champions personal dump use different names for these forms.
export const champoutFormNames: Readonly<Record<string, string>> = {
  floette: "Floette-Eternal",
  "mega-floette": "Floette-Mega",
  maushold: "Maushold",
  "gourgeist-jumbo-variety": "Gourgeist-Jumbo",
  "maushold-family-of-four": "Maushold-Family of Four",
  "mega-meowstic": "Meowstic-M-Mega",
  "greninja-bond": "Greninja-Ash",
  "mega-tatsugiri": "Tatsugiri-Curly-Mega",
};
