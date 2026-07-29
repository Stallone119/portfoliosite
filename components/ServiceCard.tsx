import { Check } from "lucide-react";
import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <div className="card-base p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-light text-primary">
        <Icon size={26} />
      </div>
      <h3 className="mt-5 text-xl font-bold text-primary">{service.title}</h3>
      <p className="mt-3 text-sm text-foreground/70">{service.description}</p>
      <ul className="mt-5 space-y-2">
        {service.deliverables.map((d) => (
          <li key={d} className="flex items-start gap-2 text-sm text-foreground/80">
            <Check size={16} className="mt-0.5 shrink-0 text-accent" />
            {d}
          </li>
        ))}
      </ul>
      <p className="mt-6 font-semibold text-secondary">{service.startingPrice}</p>
    </div>
  );
}
