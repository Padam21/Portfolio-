import { OrbitNode } from "@/components/observatory/OrbitNode";
import { disciplines } from "@/lib/content/disciplines";

/** Mobile/tablet About layout: the discipline ring unrolled into rows. */
export function DisciplineList() {
  return (
    <ul className="border-gray-deep/40 mt-14 border-t lg:hidden">
      {disciplines.map((d) => (
        <li
          key={d.label}
          className="border-gray-deep/40 flex items-start gap-4 border-b py-5"
        >
          <OrbitNode
            variant="double"
            size={22}
            className="text-gray-warm mt-0.5"
          />
          <div>
            <h3 className="obs-label text-cream">{d.label}</h3>
            <p className="text-gray-warm mt-1 text-sm leading-relaxed">
              {d.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
