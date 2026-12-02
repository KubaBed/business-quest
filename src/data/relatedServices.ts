import { services, type Service } from "@/data/services";

/** Usługa podlinkowana pod wpisem: slug wpisu -> slug usługi. */
const serviceByPost: Record<string, string> = {
  "pcm-skuteczne-zarzadzanie-i-komunikacja-w-trudnych-sytuacjach": "sparing-partner",
  "praktyczne-zastosowanie-przywodztwa-sytuacyjnego-blancharda": "sparing-partner",
  "coachingowy-styl-zarzadzania": "sparing-partner",
  "zaufanie-w-zespole": "sparing-partner",
  "5-sprawdzonych-pytan-do-zespolu-jak-zweryfikowac-swoja-prace-jako-lider": "sparing-partner",
  "znajomosc-kontekstu-biznesowego-jak-skutecznie-wdrozyc-sie-w-nowa-branze": "sparing-partner",
  "risklog-a-podejmowanie-decyzji": "sparing-partner",
  "fundament-wspolpracy-postawy-budujace-sukces-zespolu": "procesy-hr",
  "mit-prosta-metoda-na-zwiekszenie-transparetnosci-na-poziomie-zadan": "procesy-hr",
  "happiness-index-w-pracy-klucz-do-zrozumienia-zadowolenia-zespolu": "procesy-hr",
  "jak-delegowac-zadania-porownanie-narzedzi-macierz-raci-i-delegacyjny-poker": "procesy-hr",
  "brainwriting": "procesy-hr",
  "czym-jest-intent-to-stay-i-dlaczego-warto-go-mierzyc": "procesy-hr",
  "jak-efektywnie-prowadzic-spotkania-11-praktyczny-przewodnik-dla-liderow": "procesy-hr",
  "ankiety-satysfakcji-czy-maja-sens": "procesy-hr",
  "skalowanie-organizacji": "procesy-hr",
};

export function servicesForPost(postSlug: string): Service[] {
  return services.filter((s) => s.slug === serviceByPost[postSlug]);
}

/** Odwrotność pola caseStudies w services.ts. */
export function servicesForCaseStudy(caseSlug: string): Service[] {
  return services.filter((s) => s.caseStudies.includes(caseSlug));
}
