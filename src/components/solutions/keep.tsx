/** "E-ffly" never breaks at its hyphen, wherever a Soluciones page says it. */
export function keep(text: string) {
  return text.split("E-ffly").flatMap((part, i) => (i ? [<span key={i} className="whitespace-nowrap">E-ffly</span>, part] : [part]));
}
