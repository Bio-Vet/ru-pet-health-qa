# ru-pet-health-qa

**Russian pet-health Q&A corpus from the knowledge base of a veterinary
clinic network** —
3 736 question–answer pairs from the public knowledge base of the
[BioVet](https://bio.vet) clinic network (Moscow, 21 clinics, 24/7,
in-house laboratory). Every pair carries a species tag, a category and the
URL of the live page it belongs to.

> **Review status (23 Dec 2026).** About 1 360 pairs belong to pages signed off
> by BioVet veterinarians in review rounds since August 2026; about 1 570 to
> pages that carry an earlier review date. The remaining pairs (service pages and
> information about the clinics) have not been through a review round yet.
> A control sample was re-read by BioVet veterinarians on 25 Aug 2026
> (3 corrections, applied to the dataset and the source articles). Nine
> vaccination answers still describe the earlier two-dose course for puppies
> and kittens and will change after a pending veterinary review. The 175 answers
> about emergencies and home visits corrected in 1.4.1 and 1.4.2 follow the clinic
> network's rule "life at risk — straight to the nearest clinic"; BioVet
> veterinarians have yet to confirm the new wording.

Use cases: RAG over veterinary content, eval sets for Russian LLMs,
intent/NER training, research.

## Data

One file — [`data/qa.json`](data/qa.json): `meta` + `items[]` with
`id`, `question`, `answer` (Russian), `species`
(`dog | cat | rabbit | rodent | bird | reptile | ferret | general`),
`category` (`bolezni` diseases · `simptomy` symptoms · `privivki`
vaccination · `porody` breeds · `uhod` care · `services` · `voprosy` misc ·
`other` nutrition, lab norms, calculators, clinics and laboratory),
`source_url`, `article`.

`origin` is present only in pairs added straight from the FAQ section of an
article reviewed by BioVet veterinarians (`page-faq`, ids start with `faq-`).
Prices in answers come from the BioVet price list on the release date
(`meta.updated`); home-visit fares are the partner service's tariff. What
changed in each release is in `meta.changelog`.

Coverage: cat 1 026 · dog 954 · general 713 · rodent 279 · bird 232 ·
rabbit 209 · reptile 193 · ferret 130.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

Educational content — not a substitute for veterinary examination. Answers
describe typical cases; specific diagnosis and treatment are always decided
by a veterinarian in person.

## Related

[pet-food-safety](https://github.com/Bio-Vet/pet-food-safety) ·
pet-vaccination-schedules · pet-vital-signs ·
pet-parasite-prevention-schedules — the BioVet open-data family
([overview](https://bio.vet/open-data/)).
