import siteConfig from "@/config/siteConfig";

export default function Footer() {
  return (
    <p className="mt-6 text-center text-[11px] text-muted">
      {siteConfig.poweredBy}
    </p>
  );
}
