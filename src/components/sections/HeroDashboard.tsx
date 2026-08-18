const metrics = [
  {
    label: "Active workflows",
    value: "128",
    surface: "bg-[#eceffa]",
    valueColor: "text-brand-600",
  },
  {
    label: "Time saved",
    value: "42%",
    surface: "bg-[#e9effc]",
    valueColor: "text-chart-blue",
  },
  {
    label: "Tasks automated",
    value: "3.8k",
    surface: "bg-[#eaf7f0]",
    valueColor: "text-chart-green",
  },
];

/**
 * Pure CSS/SVG recreation of the product screenshot in the hero — no images,
 * no client-side JavaScript.
 */
export default function HeroDashboard() {
  return (
    <div
      aria-hidden
      className="rounded-[22px] border border-transparent p-3.5 sm:p-4"
    >
      {/* Browser chrome */}
      <div className="flex h-11 items-center gap-1.5 rounded-[14px] bg-white px-4 sm:h-12">
        <span className="h-[7px] w-[7px] rounded-full bg-[#d5d8e0]" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#d5d8e0]" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#d5d8e0]" />
      </div>

      {/* Panel header */}
      <div className="mt-7 px-1">
        <p className="text-[15px] font-semibold leading-none text-[#0b1220]">
          Operations Overview
        </p>
        <p className="mt-2.5 text-[11px] leading-none text-[#d4d4dd]">
          Monday, August 17
        </p>
      </div>

      {/* Metric cards */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className={`rounded-[13px] px-3 py-[26px] sm:px-4 ${metric.surface}`}
          >
            <p className="truncate text-[9px] font-bold leading-none text-[#6b7280] sm:text-[10px]">
              {metric.label}
            </p>
            <p
              className={`mt-2.5 text-[22px] font-bold leading-none tracking-[-0.02em] sm:text-[25px] ${metric.valueColor}`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Weekly activity chart */}
      <div className="relative mt-5 px-1">
        <p className="absolute left-1 top-0 text-[11px] font-semibold leading-none text-black">
          Weekly activity
        </p>
        <svg
          viewBox="0 0 300 110"
          preserveAspectRatio="none"
          className="h-[128px] w-full sm:h-[144px]"
        >
          <polyline
            points="0,100 18,80 33,88 50,66 66,74 84,54 100,62 118,42 134,50 152,32 168,40 186,24 202,32 222,12 240,22 263,2 276,17 300,7"
            fill="none"
            stroke="#a855f7"
            strokeWidth="1.75"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="106"
            x2="300"
            y2="106"
            stroke="#ffffff"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
