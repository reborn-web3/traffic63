/**
 * Russian typography for headings: glue short prepositions, conjunctions and
 * particles to the next word with a non-breaking space, so a line never ends
 * with "в", "и", "за"… (e.g. "в интернете" never splits as "в / интернете").
 */
const SHORT =
  /(^|[\s«(—-])(в|во|и|а|но|с|со|к|ко|о|об|у|я|на|за|по|от|до|не|ни|из|для|без|под|над|при|про|что|как|ваш|вашей|вашего|наш)\s+/giu;

export const nb = (text: string): string =>
  text
    // run twice so chains like "и в" are both glued
    .replace(SHORT, "$1$2 ")
    .replace(SHORT, "$1$2 ")
    // a dash never starts a line: glue it to the word before
    .replace(/\s+—/g, " —");
