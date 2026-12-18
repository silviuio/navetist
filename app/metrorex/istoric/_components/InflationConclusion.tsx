import { latestPriceHistoryEntry } from "./priceHistoryData";
import {
  NEXT_PRICE_CHANGE_DATE,
  formatDateRoMonthYear,
} from "../../../lib/dates";

function comparisonPhrase(differencePercent: number): string {
  if (Math.abs(differencePercent) < 5) return "aproape de";
  return differencePercent > 0 ? "peste" : "sub";
}

export default function InflationConclusion() {
  const entry = latestPriceHistoryEntry;
  const nextChangeMonthYear = formatDateRoMonthYear(NEXT_PRICE_CHANGE_DATE);
  const comparison = comparisonPhrase(entry.inflationDifferencePercent);
  const priceColor = entry.upcoming ? "text-orange-400" : "text-sky-400";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
      <p className="text-sm text-zinc-300 leading-6 max-w-3xl">
        Biletul de metrou a rămas, în multe perioade, sub ritmul inflației.{" "}
        {entry.upcoming && nextChangeMonthYear
          ? `Cu majorarea anunțată pentru ${nextChangeMonthYear}, ajunge la `
          : `Din ${entry.label}, o călătorie costă `}
        <span className={`font-semibold ${priceColor}`}>{entry.priceFmt}</span>
        , {comparison} reperul inflației cumulate din 2000:{" "}
        <span className="font-semibold text-orange-300">
          {entry.inflationAdjustedPriceFmt}
        </span>
        .
      </p>
    </div>
  );
}
