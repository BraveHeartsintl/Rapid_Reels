import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { fmtMoney } from "@/lib/format";

/** Standard packages — same as the Rapid Reels app (package_selection_screen.dart). */
const PACKAGES = [
  {
    packageId: "pkg_bronze",
    name: "Bronze",
    price: 100,
    duration: 60,
    popular: false,
    features: ["1 hour on-site coverage", "Up to 2 reels", "Basic color correction"],
  },
  {
    packageId: "pkg_silver",
    name: "Silver",
    price: 250,
    duration: 180,
    popular: false,
    features: [
      "3 hours on-site coverage",
      "Up to 4 reels",
      "Modern transitions & music sync",
      "Live reel station",
    ],
  },
  {
    packageId: "pkg_gold",
    name: "Gold",
    price: 500,
    duration: 360,
    popular: true,
    features: [
      "6 hours on-site coverage",
      "Up to 6 reels",
      "Cinematic color grading",
      "Highlight montage",
      "Live reel station",
    ],
  },
];

export function PackagesGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {PACKAGES.map((pkg) => (
        <Card key={pkg.packageId} className="flex flex-col">
          <p className="text-sm text-[var(--rr-secondary)]">
            {pkg.duration / 60} {pkg.duration / 60 === 1 ? "hour" : "hours"} coverage
            {pkg.popular ? " · Most popular" : ""}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">{pkg.name}</h2>
          <p className="mt-3 text-3xl font-bold text-white">{fmtMoney(pkg.price)}</p>
          <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--rr-text-secondary)]">
            {pkg.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <Button href="/event-type-selection" className="mt-8 w-full">
            Book {pkg.name}
          </Button>
        </Card>
      ))}
    </div>
  );
}
