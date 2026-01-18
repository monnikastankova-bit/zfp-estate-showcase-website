import { Icon, IconKey } from "./Icon";

interface FeatureCardProps {
  title: string;
  desc?: string;
  icon: IconKey;
}

export function FeatureCard({ title, desc, icon }: FeatureCardProps) {
  return (
    <div className="group p-5 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Icon */}
      <div className="w-10 h-10 flex items-center justify-center mb-3 bg-sand/50 rounded-sm">
        <Icon name={icon} className="w-5 h-5 text-champagne" />
      </div>

      {/* Title with underline on hover (same behaviour as links in services) */}
      <div className="relative inline-block">
        <h4 className="text-charcoal font-display text-sm relative">
          <span className="relative">
            {title}
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full" />
          </span>
        </h4>
      </div>

      {desc && (
        <p className="text-warm-gray text-xs font-body mt-1">{desc}</p>
      )}
    </div>
  );
}
