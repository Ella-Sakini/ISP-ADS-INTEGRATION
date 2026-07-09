import siteConfig from "@/config/siteConfig";

export default function Header({
  title = siteConfig.tagline,
  description = siteConfig.description,
}) {
  return (
   <div className="relative overflow-hidden bg-white px-6 pt-6 pb-8">
      <img
        src="/zuree-kenya.jpeg"
        alt={siteConfig.brandName}
        className="h-9 w-auto"
      />

      <h1 className="mt-4 text-xl font-extrabold leading-snug text-ink">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {description}
      </p>

      <p className="mt-3 text-[11px] font-semibold tracking-wide text-slate-400">
        {siteConfig.poweredBy}
      </p>
    </div>
  );
}
