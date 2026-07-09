import Link from "next/link";

export default function HomePage() {
  return (
    <main className="portal-shell">
      <div className="portal-card">
        <h1 className="portal-title">
          Welcome to the Free WiFi Portal
        </h1>

        <p className="portal-description">
          Choose how you would like to access the internet.
        </p>

        <div className="options-container">

          {/* Watch Ads */}
          <Link href="/ads" className="option-card wifi-option">
            <div className="option-content">
              <h3 className="option-label">
                Watch Sponsored Ads
              </h3>

              <p className="option-description">
                Watch one sponsored advert to unlock 30 minutes of free internet.
              </p>

              <span className="option-button">
                Watch Ad
              </span>
            </div>
          </Link>

          {/* Buy Internet */}
          <Link href="/pay" className="option-card">
            <div className="option-content">
              <h3 className="option-label">
                Buy Internet Package
              </h3>

              <p className="option-description">
                Purchase hourly or daily internet passes using M-Pesa.
              </p>

              <span className="option-button">
                Buy Package
              </span>
            </div>
          </Link>

          {/* Invite Friends */}
          <Link href="/refer" className="option-card">
            <div className="option-content">
              <h3 className="option-label">
                Invite Friends
              </h3>

              <p className="option-description">
                Share your referral link and earn free internet minutes.
              </p>

              <span className="option-button">
                Get Referral Link
              </span>
            </div>
          </Link>

        </div>
      </div>
    </main>
  );
}
