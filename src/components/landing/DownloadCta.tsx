import Image from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import { download } from "@/content/landing";
import { site } from "@/config/site";
import styles from "./DownloadCta.module.css";

export function DownloadCta() {
  const inPlayStore = site.playStoreUrl !== "";
  const url = inPlayStore ? site.playStoreUrl : site.apkUrl;
  return (
    <section id="descargar" className={styles.section} aria-labelledby="download-title">
      <div className={styles.photo}>
        <Image
          src="/images/cta-phone.jpg"
          alt=""
          fill
          sizes="(min-width: 1280px) 45vw, 90vw"
          className={styles.photoImg}
        />
      </div>
      <div className={styles.content}>
        <h2 id="download-title" className={styles.title}>
          {download.title}
        </h2>
        <div className={styles.actions}>
          <Button href={url} size="lg" icon="download" iconPosition="right" disabled={url === ""}>
            {inPlayStore ? download.button : download.apkButton}
          </Button>
          {!inPlayStore && <p className={styles.soon}>{download.apkNote}</p>}
        </div>
      </div>
    </section>
  );
}
