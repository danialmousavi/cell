import styles from "./service-fiber.module.css";

export function FiberStroke({ path }: { path?: string }) {
  return (
    <>
      <path d={path} className={styles.track} />
      {[styles.wave, styles.offsetWave].map((wave) => (
        <g key={wave} className={wave}>
          {[styles.tail, styles.trail, styles.head].map((layer) => (
            <path key={layer} d={path} className={`${styles.pulse} ${layer}`} pathLength={1000} />
          ))}
        </g>
      ))}
    </>
  );
}
