import CVPreview from "@/components/CVPreview";
import type { CVData } from "@/lib/cv";

/**
 * A4 sheet scaled down to fit its container. The caller supplies the
 * responsive height + scale classes (outerHeight / innerScale), e.g.
 * heightClass="h-[404px] min-[400px]:h-[472px] sm:h-[764px]"
 * innerClassName="scale-[0.36] min-[400px]:scale-[0.42] sm:scale-[0.68]".
 */
export default function ScaledPreview({
  data,
  heightClass = "h-[472px]",
  innerClassName = "scale-[0.42] sm:scale-[0.68]",
}: {
  data: CVData;
  heightClass?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[210mm] overflow-hidden ${heightClass}`} aria-hidden>
      <div className={`absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 ${innerClassName}`}>
        <CVPreview data={data} />
      </div>
    </div>
  );
}
