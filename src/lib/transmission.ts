// Messages de transmission RP, au format :
//
//   ```
//   + Transmission entrante```
//
//   Provenance : …
//   Destinataire : …
//   Copie : …
//
//   <message>
//
//   <grade + matricule>
//
//
//   ```
//   - Fin de transmission```

export interface TransmissionInput {
  provenance: string;
  destinataire: string;
  copie: string;
  message: string;
  signature: string;
}

/** Limite d'un message Discord sans Nitro. */
export const DISCORD_LIMIT = 2000;

const FENCE = "```";

function cleanBlock(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/^\n+|\n+$/g, "");
}

/** Champs obligatoires manquants (vide = prêt à copier). */
export function missingFields(t: TransmissionInput): string[] {
  const missing: string[] = [];
  if (!t.provenance.trim()) missing.push("provenance");
  if (!t.destinataire.trim()) missing.push("destinataire");
  if (!cleanBlock(t.message)) missing.push("message");
  if (!t.signature.trim()) missing.push("signature");
  return missing;
}

export function buildTransmission(t: TransmissionInput): string {
  return [
    FENCE,
    `+ Transmission entrante${FENCE}`,
    "",
    `Provenance : ${t.provenance.trim()}`,
    `Destinataire : ${t.destinataire.trim()}`,
    `Copie : ${t.copie.trim() || "N/A"}`,
    "",
    cleanBlock(t.message),
    "",
    t.signature.trim(),
    "",
    "",
    FENCE,
    `- Fin de transmission${FENCE}`,
  ].join("\n");
}

/** Ajoute des valeurs en tête de l'historique des suggestions (sans doublon, taille bornée). */
export function remember(history: string[], values: string[], max = 20): string[] {
  const fresh = values.map((v) => v.trim()).filter(Boolean);
  const seen = new Set<string>();
  return [...fresh, ...history].filter((v) => {
    const key = v.toLocaleLowerCase("fr-FR");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, max);
}
