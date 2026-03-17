type AdBannerVariant = "leaderboard" | "rectangle";

interface AdBannerProps {
  variant: AdBannerVariant;
  contactEmail?: string;
}

export function AdBanner({
  variant,
  contactEmail = "mmuteeb260@gmail.com",
}: AdBannerProps) {
  const isLeaderboard = variant === "leaderboard";

  return (
    <a
      href={`mailto:${contactEmail}?subject=Advertising%20Inquiry%20-%20Sticker%20World`}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
      aria-label="Advertisement – contact us to advertise here"
    >
      <div
        className={[
          "relative border-2 border-dashed rounded-2xl transition-all duration-300",
          "group-hover:border-ad-accent group-hover:bg-ad-hover group-hover:shadow-ad",
          "border-ad-border bg-ad-bg",
          isLeaderboard
            ? "w-full flex items-center justify-center py-4 px-6 min-h-[90px]"
            : "max-w-[336px] mx-auto flex flex-col items-center justify-center py-10 px-6 min-h-[260px]",
        ].join(" ")}
      >
        {/* AD label */}
        <span className="absolute top-2 left-3 text-[10px] font-bold uppercase tracking-widest text-ad-label font-body select-none">
          Advertisement
        </span>

        {isLeaderboard ? (
          <div className="flex items-center gap-4">
            <span className="text-3xl">📢</span>
            <div>
              <p className="text-base font-bold font-display text-ad-text">
                Your Ad Here
              </p>
              <p className="text-xs text-ad-label font-body">
                Contact us to advertise in this spot
              </p>
            </div>
            <span className="ml-4 px-4 py-1.5 rounded-full text-xs font-bold font-body border border-ad-border-btn text-ad-btn bg-ad-btn-bg group-hover:bg-ad-btn-hover transition-colors whitespace-nowrap">
              Get in Touch →
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-5xl">📢</span>
            <p className="text-xl font-bold font-display text-ad-text">
              Your Ad Here
            </p>
            <p className="text-sm text-ad-label font-body max-w-[200px]">
              Contact us to advertise in this spot
            </p>
            <span className="mt-2 px-5 py-2 rounded-full text-xs font-bold font-body border border-ad-border-btn text-ad-btn bg-ad-btn-bg group-hover:bg-ad-btn-hover transition-colors">
              Get in Touch →
            </span>
          </div>
        )}
      </div>
    </a>
  );
}
