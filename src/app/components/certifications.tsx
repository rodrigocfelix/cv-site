import { ExternalArrow } from "@/components/ui/external-arrow";
import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { Certification } from "@/lib/types";

interface CertificationItemProps {
  certification: Certification;
}

function CertificationItem({ certification }: CertificationItemProps) {
  const { title, issuer, date, link } = certification;

  return (
    <>
      <div className="flex items-baseline justify-between gap-x-2">
        <h3 className="text-sm font-medium leading-snug print:leading-none">
          {link ? (
            <a
              className="hover:underline"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} certificate`}
            >
              {title}
              <ExternalArrow />
            </a>
          ) : (
            title
          )}
        </h3>
        <div
          className="shrink-0 text-[13px] tabular-nums text-muted-foreground print:leading-none"
          title={`Issued: ${date}`}
        >
          {date}
        </div>
      </div>
      <div className="mt-1.5 text-sm text-body print:mt-1 print:text-[12px] print:leading-tight">
        {issuer}
      </div>
    </>
  );
}

interface CertificationsProps {
  certifications: readonly Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <Section
      title={SECTION_TITLES.certifications}
      titleId="certifications-section"
    >
      <div className="space-y-4 print:space-y-1">
        {certifications.map((item) => (
          <article key={item.title} className="print:break-inside-avoid">
            <CertificationItem certification={item} />
          </article>
        ))}
      </div>
    </Section>
  );
}
