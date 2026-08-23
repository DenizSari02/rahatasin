const CITIES: Array<{ name: string; x: number; y: number }> = [
  { name: "İstanbul", x: 198, y: 92 },
  { name: "Bursa", x: 228, y: 128 },
  { name: "İzmir", x: 168, y: 198 },
  { name: "Antalya", x: 262, y: 268 },
  { name: "Ankara", x: 368, y: 138 },
  { name: "Samsun", x: 468, y: 78 },
  { name: "Adana", x: 428, y: 248 },
  { name: "Gaziantep", x: 512, y: 252 },
  { name: "Trabzon", x: 612, y: 88 },
  { name: "Van", x: 778, y: 198 },
];

const ROUTES: Array<[number, number]> = [
  [0, 4],
  [0, 1],
  [2, 0],
  [4, 3],
  [4, 6],
  [2, 3],
  [6, 7],
  [4, 5],
  [5, 8],
  [7, 9],
];

export function TurkeyCoverage() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-navy-700/40">
      <svg
        viewBox="0 0 920 380"
        className="h-auto w-full"
        role="img"
        aria-label="Türkiye genelinde örnek şehirler arası nakliyat hatları. Fiziksel şube haritası değildir."
      >
        <title>Türkiye genelinde örnek nakliyat hatları</title>
        <path
          d="M118 108 C150 78 210 72 268 80 C330 70 392 58 458 64 C530 52 602 68 668 92 C730 112 792 148 828 188 C848 216 836 248 800 268 C754 296 690 312 628 322 C560 336 492 348 430 338 C368 348 308 342 256 322 C210 304 172 268 152 230 C132 196 128 150 118 108 Z"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(212,160,23,0.35)"
          strokeWidth="1.4"
        />
        <path
          d="M96 96 C118 82 146 86 158 104 C150 122 126 132 108 122 C98 114 92 104 96 96 Z"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(212,160,23,0.35)"
          strokeWidth="1.4"
        />
        {ROUTES.map(([from, to]) => {
          const a = CITIES[from];
          const b = CITIES[to];
          return (
            <line
              key={`${a.name}-${b.name}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="rgba(212,160,23,0.38)"
              strokeWidth="1.2"
              strokeDasharray="5 6"
            />
          );
        })}
        {CITIES.map((city) => (
          <g key={city.name}>
            <circle cx={city.x} cy={city.y} r="4.5" fill="#d4a017" />
            <circle cx={city.x} cy={city.y} r="9" fill="rgba(212,160,23,0.16)" />
            <text
              x={city.x}
              y={city.y - 14}
              textAnchor="middle"
              fill="rgba(255,255,255,0.88)"
              fontSize="12"
              fontWeight="600"
            >
              {city.name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="border-t border-white/10 px-4 py-3 text-center text-xs text-white/55">
        Örnek şehir hatları. Bu görsel şube veya ofis konumları göstermez.
      </figcaption>
    </figure>
  );
}
