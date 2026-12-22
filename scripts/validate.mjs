/** Dependency-free validator for data/qa.json (CI runs on every push). */
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const d = JSON.parse(read("../data/qa.json"));
const errors = [];
const err = (m) => errors.push(m);
const SPECIES = new Set(["dog", "cat", "rabbit", "rodent", "bird", "reptile", "ferret", "general"]);
const CATS = new Set(["bolezni", "simptomy", "privivki", "porody", "uhod", "services", "voprosy", "other"]);
if (d.meta?.license !== "CC-BY-4.0") err("meta.license must be CC-BY-4.0");
if (d.meta?.language !== "ru") err("meta.language must be ru");
const ids = new Set(), bySpecies = {};
for (const it of d.items ?? []) {
	const at = `item "${it.id ?? "?"}"`;
	if (!it.id) err(`${at}: id missing`);
	if (ids.has(it.id)) err(`${at}: duplicate id`); ids.add(it.id);
	if (!SPECIES.has(it.species)) err(`${at}: bad species "${it.species}"`);
	if (!CATS.has(it.category)) err(`${at}: bad category "${it.category}"`);
	if ((it.question ?? "").length < 10 || !it.question.trim().endsWith("?")) err(`${at}: bad question`);
	if ((it.answer ?? "").length < 40) err(`${at}: answer too short`);
	if (!/^https:\/\/bio\.vet\//.test(it.source_url ?? "")) err(`${at}: bad source_url`);
	if (/<[a-z/!][^>]*>|\{\{|\]\(| --- |\*\*/i.test(`${it.question} ${it.answer} ${it.article}`)) err(`${at}: markup or shortcode left in text`);
	if ("origin" in it ? it.origin !== "page-faq" || !it.id.startsWith("faq-") : it.id?.startsWith("faq-")) err(`${at}: origin "page-faq" and the "faq-" id prefix go together`);
	bySpecies[it.species] = (bySpecies[it.species] ?? 0) + 1;
}
// README, package.json, CITATION.cff and the changelog must describe this very file
const num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
const readme = read("../README.md"), version = d.meta?.version;
if (JSON.parse(read("../package.json")).version !== version) err("package.json: version differs from meta.version");
if (!read("../CITATION.cff").includes(`\nversion: ${version}\n`)) err("CITATION.cff: version differs from meta.version");
if (d.meta?.changelog?.at(-1)?.version !== version) err("meta.changelog: no entry for meta.version");
if (!readme.includes(`${num(ids.size)} question–answer pairs`)) err(`README: pair count is not ${num(ids.size)}`);
for (const [s, n] of Object.entries(bySpecies)) if (!new RegExp(`[ \n]${s} ${num(n)}[ .]`).test(readme)) err(`README coverage: ${s} is ${num(n)}`);
if ((d.items ?? []).length < 3000) err(`only ${(d.items ?? []).length} items (<3000)`);
if (errors.length) {
	console.error("FAILED:\n" + errors.slice(0, 30).map((e) => "  - " + e).join("\n") + (errors.length > 30 ? `\n  …и ещё ${errors.length - 30}` : ""));
	process.exit(1);
}
console.log(`OK: ${d.items.length} Q&A pairs`);
