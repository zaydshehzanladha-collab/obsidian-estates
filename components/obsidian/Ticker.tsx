"use client";

const locations =
  "MAYFAIR · KNIGHTSBRIDGE · BELGRAVIA · CHELSEA · HAMPSHIRE · COTSWOLDS · CÔTE D'AZUR · MONACO · GENEVA · DUBAI · NEW YORK · HONG KONG · BIARRITZ · ASPEN · ";

export function Ticker() {
  const repeated = locations.repeat(2);

  return (
    <div className="bg-[#111110] py-4 overflow-hidden select-none">
      <div className="flex whitespace-nowrap w-max animate-marquee">
        <span
          className="font-sans font-light text-[#F9F6F2]/38 tracking-[0.32em] uppercase"
          style={{ fontSize: "0.6rem" }}
        >
          {repeated}
        </span>
        <span
          className="font-sans font-light text-[#F9F6F2]/38 tracking-[0.32em] uppercase"
          style={{ fontSize: "0.6rem" }}
        >
          {repeated}
        </span>
      </div>
    </div>
  );
}
