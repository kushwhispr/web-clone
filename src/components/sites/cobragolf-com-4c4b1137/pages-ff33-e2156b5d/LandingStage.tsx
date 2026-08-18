import Image from "next/image";

const ASSETS = "/sites/cobragolf-com-4c4b1137/pages-ff33-e2156b5d/images";

export function LandingStage({
  hand,
  onToggleHand,
  onNext,
}: {
  hand: "right" | "left";
  onToggleHand: () => void;
  onNext: () => void;
}) {
  return (
    <div className="landing-container">
      <div className="landing-container-content">
        <Image
          className="landing-logo"
          src={`${ASSETS}/ff_logo_black.svg`}
          alt="FutureFit"
          width={320}
          height={80}
          priority
        />
        <p>
          Start by placing your club in the &quot;A1&quot; setting.
          <br />
          Hit 5-10 shots with the club.
        </p>

        <div className="dex-toggle">
          <div
            className={`toggle ${hand === "right" ? "active" : ""}`}
            onClick={onToggleHand}
          >
            <div className="toggle-label">LEFT HANDED</div>
            <div className="toggle-switch">&nbsp;</div>
            <div className="toggle-label">RIGHT HANDED</div>
          </div>
        </div>

        <div className="button button--primary" onClick={onNext}>
          NEXT
        </div>
      </div>
    </div>
  );
}
