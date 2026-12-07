import { site } from "@/content/site";
import typography from "@/styles/typography.module.css";
import styles from "./MeasurementJourney.module.css";

export function MeasurementJourney() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <span>{site.solution.conceptualLabel}</span>
        <code className={`${typography.technical} ${styles.leadId}`}>lead_id: {site.brand.exampleLeadId}</code>
      </figcaption>
      <ol className={styles.journey} role="list" aria-label={site.solution.journey}>
        {site.solution.nodes.map((node) => <li key={node} className={styles.node}>{node}</li>)}
      </ol>
      <p className={typography.caption}>{site.solution.conditionalReturn}</p>
    </figure>
  );
}
