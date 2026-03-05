import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Facility, CATEGORY_COLORS } from "@/types/campus";
import { facilities } from "@/data/campusData";

interface CampusMapProps {
  selectedFacility: Facility | null;
  routeFrom: Facility | null;
  routeTo: Facility | null;
  onSelectFacility: (facility: Facility) => void;
  highlightedCategory: string | null;
}

const CampusMap: React.FC<CampusMapProps> = ({
  selectedFacility,
  routeFrom,
  routeTo,
  onSelectFacility,
  highlightedCategory,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const getOpacity = useCallback(
    (f: Facility) => {
      if (highlightedCategory && f.category !== highlightedCategory) return 0.25;
      return 1;
    },
    [highlightedCategory]
  );

  const isActive = (f: Facility) =>
    f.id === selectedFacility?.id || f.id === routeFrom?.id || f.id === routeTo?.id;

  // Generate route line
  const routePath =
    routeFrom && routeTo
      ? `M ${routeFrom.x + routeFrom.width / 2} ${routeFrom.y + routeFrom.height / 2} 
         C ${(routeFrom.x + routeTo.x) / 2 + routeFrom.width / 2} ${routeFrom.y + routeFrom.height / 2},
           ${(routeFrom.x + routeTo.x) / 2 + routeTo.width / 2} ${routeTo.y + routeTo.height / 2},
           ${routeTo.x + routeTo.width / 2} ${routeTo.y + routeTo.height / 2}`
      : null;

  return (
    <div className="w-full h-full relative bg-map-bg map-grid overflow-auto">
      <svg
        viewBox="0 0 820 520"
        className="w-full h-full min-w-[600px] min-h-[400px]"
        style={{ minWidth: 600 }}
      >
        {/* Roads */}
        <line x1="50" y1="400" x2="750" y2="400" stroke="hsl(var(--map-road))" strokeWidth="8" strokeLinecap="round" />
        <line x1="200" y1="100" x2="200" y2="480" stroke="hsl(var(--map-road))" strokeWidth="6" strokeLinecap="round" />
        <line x1="450" y1="100" x2="450" y2="480" stroke="hsl(var(--map-road))" strokeWidth="6" strokeLinecap="round" />
        <line x1="100" y1="250" x2="700" y2="250" stroke="hsl(var(--map-road))" strokeWidth="6" strokeLinecap="round" />
        <line x1="680" y1="130" x2="680" y2="450" stroke="hsl(var(--map-road))" strokeWidth="5" strokeLinecap="round" />

        {/* Green areas */}
        <rect x="100" y="100" rx="8" ry="8" width="30" height="30" fill="hsl(var(--map-grass))" />
        <rect x="700" y="250" rx="8" ry="8" width="25" height="25" fill="hsl(var(--map-grass))" />
        <circle cx="400" y="480" r="12" fill="hsl(var(--map-grass))" />

        {/* Route path */}
        {routePath && (
          <>
            <path
              d={routePath}
              fill="none"
              stroke="hsl(var(--campus-gold))"
              strokeWidth="4"
              strokeDasharray="8 4"
              strokeLinecap="round"
              opacity={0.9}
            />
            <path
              d={routePath}
              fill="none"
              stroke="hsl(var(--campus-gold))"
              strokeWidth="4"
              strokeDasharray="8 4"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-24"
                dur="1s"
                repeatCount="indefinite"
              />
            </path>
          </>
        )}

        {/* Buildings */}
        {facilities.map((f) => {
          const active = isActive(f);
          const hovered = hoveredId === f.id;
          const color = CATEGORY_COLORS[f.category];

          return (
            <g
              key={f.id}
              onClick={() => onSelectFacility(f)}
              onMouseEnter={() => setHoveredId(f.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ cursor: "pointer", opacity: getOpacity(f), transition: "opacity 0.3s" }}
            >
              {/* Shadow */}
              <rect
                x={f.x + 2}
                y={f.y + 2}
                width={f.width}
                height={f.height}
                rx={6}
                fill="rgba(0,0,0,0.08)"
              />
              {/* Building body */}
              <rect
                x={f.x}
                y={f.y}
                width={f.width}
                height={f.height}
                rx={6}
                fill={active ? color : "hsl(var(--map-building))"}
                stroke={active || hovered ? color : "hsl(var(--border))"}
                strokeWidth={active ? 3 : hovered ? 2 : 1}
                style={{ transition: "all 0.2s" }}
              />
              {/* Label */}
              <text
                x={f.x + f.width / 2}
                y={f.y + f.height / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={f.width > 80 ? 9 : 7}
                fontFamily="var(--font-display)"
                fontWeight={active ? 700 : 500}
                fill={active ? "white" : "hsl(var(--foreground))"}
                style={{ pointerEvents: "none" }}
              >
                {f.name.length > 18 ? f.name.slice(0, 16) + "…" : f.name}
              </text>

              {/* Pulse for active */}
              {active && (
                <circle
                  cx={f.x + f.width / 2}
                  cy={f.y - 8}
                  r={5}
                  fill={color}
                >
                  <animate
                    attributeName="r"
                    values="4;7;4"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.4;1"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Tooltip */}
              {hovered && !active && (
                <g>
                  <rect
                    x={f.x + f.width / 2 - 50}
                    y={f.y - 28}
                    width={100}
                    height={20}
                    rx={4}
                    fill="hsl(var(--foreground))"
                    opacity={0.9}
                  />
                  <text
                    x={f.x + f.width / 2}
                    y={f.y - 16}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={8}
                    fill="hsl(var(--background))"
                    fontFamily="var(--font-body)"
                  >
                    {f.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Compass */}
        <g transform="translate(770, 40)">
          <circle r="18" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" />
          <text textAnchor="middle" y="-4" fontSize="10" fontWeight="700" fill="hsl(var(--primary))" fontFamily="var(--font-display)">N</text>
          <line x1="0" y1="-12" x2="0" y2="-7" stroke="hsl(var(--primary))" strokeWidth="2" />
          <text textAnchor="middle" y="10" fontSize="6" fill="hsl(var(--muted-foreground))" fontFamily="var(--font-body)">S</text>
        </g>

        {/* Title */}
        <text x="410" y="30" textAnchor="middle" fontSize="14" fontWeight="800" fill="hsl(var(--primary))" fontFamily="var(--font-display)">
          MASENO UNIVERSITY CAMPUS
        </text>
      </svg>
    </div>
  );
};

export default CampusMap;
