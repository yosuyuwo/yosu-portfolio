import type { CSSProperties } from "react"

import type { ChromeRegion } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

const EDGE_FADE: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, black 72%, transparent)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, black 72%, transparent)",
  WebkitMaskComposite: "source-in",
}

const SAMPLE = "@container w-full overflow-hidden border border-foreground/15"

function KalaNavbar() {
  return (
    <div className={cn(SAMPLE, "bg-white text-black")}>
      <div className="flex items-center justify-between px-[4cqw] py-[3cqw]">
        <span className="text-[4.4cqw] font-light tracking-[-0.06em]">
          Kala Keramik
        </span>
        <span className="flex gap-[3cqw] text-[2.6cqw] text-[#757575]">
          <span>Koleksi</span>
          <span>Workshop</span>
        </span>
        <span className="border-b border-black text-[2.6cqw]">
          Pesan lewat WhatsApp
        </span>
      </div>
    </div>
  )
}

function RiasNavbar() {
  return (
    <div className={cn(SAMPLE, "bg-[#1f1a17] text-[#f3ebe1]")}>
      <div className="flex items-center justify-between px-[4cqw] py-[2.6cqw]">
        <span className="font-serif text-[4.4cqw] italic">ruang rias</span>
        <span className="squircle bg-[#e8cdb5] px-[3cqw] py-[1.4cqw] text-[2.6cqw] font-semibold text-[#1f1a17]">
          Cek tanggal kosong
        </span>
      </div>
    </div>
  )
}

function SeduhNavbar() {
  return (
    <div className={cn(SAMPLE, "bg-[#efe6d2] text-[#2d2418]")}>
      <div className="flex items-center justify-between px-[4cqw] py-[2.6cqw]">
        <span className="text-[4cqw] font-black tracking-[-0.04em] uppercase">
          Seduh Pagi
        </span>
        <span className="flex gap-[3cqw] text-[2.6cqw] font-medium">
          <span>Menu</span>
          <span>Lokasi</span>
        </span>
        <span className="squircle bg-[#2d2418] px-[3cqw] py-[1.4cqw] text-[2.6cqw] font-semibold text-[#efe6d2]">
          Pesan di GoFood
        </span>
      </div>
    </div>
  )
}

type FooterColumn = { title: string; lines: readonly string[] }

function FooterColumns({ columns }: { columns: readonly FooterColumn[] }) {
  return (
    <dl className="grid grid-cols-3 gap-[3cqw]">
      {columns.map((column) => (
        <div key={column.title} className="flex flex-col gap-[0.8cqw]">
          <dt className="text-[2.4cqw] opacity-60">{column.title}</dt>
          {column.lines.map((line) => (
            <dd key={line} className="text-[2.6cqw] leading-snug">
              {line}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  )
}

function KalaFooter() {
  return (
    <div className={cn(SAMPLE, "bg-white text-black")}>
      <div className="flex flex-col gap-[4cqw] px-[4cqw] py-[4cqw]">
        <FooterColumns
          columns={[
            { title: "Studio", lines: ["Jl. Raya Darmo 112", "Surabaya"] },
            { title: "Workshop", lines: ["Sabtu 10.00–13.00", "8 kursi"] },
            { title: "Kontak", lines: ["WhatsApp", "Instagram"] },
          ]}
        />
        <span className="text-[5.4cqw] font-light tracking-[-0.06em]">
          Kala Keramik
        </span>
      </div>
    </div>
  )
}

function RiasFooter() {
  return (
    <div className={cn(SAMPLE, "bg-[#1f1a17] text-[#f3ebe1]")}>
      <div className="flex flex-col gap-[3cqw] px-[4cqw] py-[3.4cqw]">
        <span className="font-serif text-[5cqw] italic">ruang rias</span>
        <FooterColumns
          columns={[
            { title: "Area", lines: ["Home visit", "se-Surabaya"] },
            { title: "Jadwal", lines: ["Senin–Minggu"] },
            { title: "Kontak", lines: ["WhatsApp", "@ruangrias"] },
          ]}
        />
      </div>
    </div>
  )
}

function SeduhFooter() {
  return (
    <div className={cn(SAMPLE, "bg-[#efe6d2] text-[#2d2418]")}>
      <div className="px-[4cqw] py-[3.4cqw]">
        <FooterColumns
          columns={[
            { title: "Lokasi", lines: ["Jl. Dharmahusada 30", "Surabaya"] },
            { title: "Buka", lines: ["07.00–22.00"] },
            { title: "Pesan", lines: ["GoFood", "GrabFood"] },
          ]}
        />
      </div>
    </div>
  )
}

const SAMPLES: Record<ChromeRegion, readonly (() => React.JSX.Element)[]> = {
  navbar: [KalaNavbar, SeduhNavbar, RiasNavbar],
  footer: [KalaFooter, RiasFooter, SeduhFooter],
}

type Props = { region: ChromeRegion; className?: string }

export function RegionSamples({ region, className }: Props) {
  return (
    <div
      aria-hidden
      style={EDGE_FADE}
      className={cn("flex flex-col gap-[0.9cqw]", className)}
    >
      {SAMPLES[region].map((Sample, index) => (
        <div
          key={Sample.name}
          className={cn(index % 2 === 1 ? "-ml-[6%] w-[106%]" : "w-full")}
        >
          <Sample />
        </div>
      ))}
    </div>
  )
}
