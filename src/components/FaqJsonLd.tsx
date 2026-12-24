import { FAQ } from "@/config/home-content";

/** Dati strutturati FAQPage: ripetono esattamente le domande e risposte già visibili nella home (nessun contenuto in più). */
export function FaqJsonLd() {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
