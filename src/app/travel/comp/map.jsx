"use client";
import React from "react";
import { ResponsiveChoropleth } from "@nivo/geo";
import worldFeatures from "./world_countries.json";
import CustomTooltip from "./customTooltip";

const Map = () => {
  const data = [
    {
      id: "FRA",
      value: ["08/02/2022 - 08/16/2022", "12/03/2022 - 02/08/2023"],
      color: "#ff6b35",
    },
    { id: "USA", value: "Living There", color: "#cfff04" },
    { id: "GTM", value: "04/04/2018 - 04/09/2018", color: "#3cb371" }, // MediumSeaGreen
    { id: "JPN", value: "05/24/2024 - 06/03/2024", color: "#00ff88" },
    { id: "TWN", value: "06/04/2024 - 06/09/2024", color: "#00ff88" },
    { id: "TUR", value: "11/17/2023 - 11/23/2024", color: "#ff6b35" },
    { id: "KHM", value: "04/04/2015 - 04/20/2015", color: "#00ff88" },
    { id: "THA", value: "12/03/2019 - 12/16/2019", color: "#00ff88" },
    { id: "GRC", value: "11/24/2023 - 11/25/2023", color: "#ff6b35" },
    { id: "ITA", value: "12/02/2023 - 12/05/2023", color: "#ff6b35" },
    { id: "CYP", value: "11/28/2023", color: "#cfff04" },
    { id: "EGY", value: "11/29/2023 - 11/30/2023", color: "#ff6b35" },
    { id: "ESP", value: "12/07/2023 - 12/09/2023", color: "#ff6b35" },
    { id: "PRT", value: "12/10/2023 - 12/12/2023", color: "#ff6b35" },
    { id: "CAN", value: "Frequently", color: "#cfff04" },
  ];

  const defs = data.map((d) => ({
    id: d.id,
    type: "linearGradient",
    colors: [
      { offset: 0, color: d.color },
      { offset: 100, color: d.color },
    ],
  }));

  const fill = data.map((d) => ({ match: { id: d.id }, id: d.id }));

  return (
    <div className="w-full">
      <div className="relative h-[420px] sm:h-[520px] w-full mb-6 rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 via-slate-900 to-black/95 shadow-[0_18px_70px_rgba(0,0,0,0.9)]">
        <div className="pointer-events-none absolute -inset-10 bg-gradient-to-tr from-[#cfff04]/18 via-transparent to-[#00ff88]/16 blur-3xl" />
        <ResponsiveChoropleth
          data={data}
          features={worldFeatures.features}
          margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
          domain={[0, 1000000]}
          unknownColor="#020617"
          label="properties.name"
          valueFormat=".2s"
          projectionScale={120}
          projectionTranslation={[0.5, 0.55]}
          projectionRotation={[0, 0, 0]}
          enableGraticule={false}
          graticuleLineColor="#1f2937"
          borderWidth={0.4}
          borderColor="#0f172a"
          defs={defs}
          fill={fill}
          legends={[
            {
              anchor: "bottom-left",
              direction: "column",
              justify: true,
              translateX: 20,
              translateY: -40,
              itemsSpacing: 0,
              itemWidth: 120,
              itemHeight: 18,
              itemDirection: "left-to-right",
              itemTextColor: "#e5e7eb",
              itemOpacity: 0.85,
              symbolSize: 18,
              effects: [
                {
                  on: "hover",
                  style: { itemTextColor: "#cfff04", itemOpacity: 1 },
                },
              ],
              data: data.map((d) => ({
                id: d.id,
                label:
                  worldFeatures.features.find((f) => f.id === d.id)?.properties
                    .name || d.id,
                color: d.color,
              })),
            },
          ]}
          tooltip={({ feature }) => {
            const countryData = data.find((d) => d.id === feature.id);
            if (!countryData) return null;
            return <CustomTooltip feature={feature} />;
          }}
        />
      </div>

      <div className="text-center">
        <div className="stats shadow bg-base-100 border border-base-300">
          <div className="stat">
            <div className="stat-title">Total Countries Visited</div>
            <div className="stat-value text-primary">{data.length}</div>
            <div className="stat-desc">Across 4 continents</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
