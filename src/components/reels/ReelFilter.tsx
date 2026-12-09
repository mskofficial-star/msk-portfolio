import { Pill } from "../ui/Pill";

export function ReelFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Filter reels by category"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((category) => (
        <Pill
          key={category}
          active={active === category}
          onClick={() => onChange(category)}
        >
          {category}
        </Pill>
      ))}
    </div>
  );
}
