import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ActionGroup } from "@/components/ui/Actions";
import { DiagnosisActionLink } from "@/components/measurement/DiagnosisActionLink";
import { site } from "@/content/site";
import typography from "@/styles/typography.module.css";
import styles from "./Hero.module.css";

// HN-01 / HERO-01: activar solo cuando #diagnostico tenga un destino real.
export function Hero({ diagnosisReady = false }: { diagnosisReady?: boolean }) {
  const heading = site.hero.heading.match(/^(.*)\b(ventas)\b(.*)$/);
  return (
    <Section first id="inicio" aria-labelledby="titulo-inicio">
      <Container>
        <div className={styles.layout}>
          <div className={styles.content}>
            <div className={typography.titleText}>
              <p className={`${typography.eyebrow} ${styles.eyebrow}`}>{site.hero.eyebrow}</p>
              <h1 id="titulo-inicio">
                {heading ? <>{heading[1]}<span className={styles.highlight}>{heading[2]}</span>{heading[3]}</> : site.hero.heading}
              </h1>
              <p className={`${typography.lead} ${styles.lead}`}>{site.hero.supportingCopy}</p>
              <p className={typography.body}>{site.hero.audience}</p>
            </div>
            {diagnosisReady && (
              <ActionGroup className={styles.actions}>
                <DiagnosisActionLink location="hero" href={site.hero.cta.href}>{site.hero.cta.label}</DiagnosisActionLink>
              </ActionGroup>
            )}
            <div className={styles.context}>
              <p className={typography.caption}>{site.hero.microcopy}</p>
              <p className={typography.caption}>{site.hero.identity}</p>
            </div>
          </div>
          <figure className={styles.trace}>
            <figcaption>{site.brand.journeyTitle}</figcaption>
            <ol className={styles.stages} role="list">
              {site.brand.journeyStages.map((stage) => <li key={stage}>{stage}</li>)}
            </ol>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
