import PortalCard from "../../components/PortalCard";
import SponsoredAdBox from "../../components/SponsoredAdBox";
import { buildAdPlayerUrl } from "../../lib/config";

export default function AdsPage({ searchParams }) {
  const ref = searchParams?.ref || "";

  const returnPath = ref
    ? `/connected?minutes=30&ref=${ref}`
    : "/connected?minutes=30";

  const adPlayerUrl = buildAdPlayerUrl(returnPath);

  return (
    <main className="portal-shell">
      <PortalCard
        step={1}
        title="Watch Sponsored Advert"
        subtitle="Watch the advert below to unlock 30 minutes of free internet."
        stepLabel="Free WiFi"
      >
        <SponsoredAdBox adPlayerUrl={adPlayerUrl} />
      </PortalCard>
    </main>
  );
}