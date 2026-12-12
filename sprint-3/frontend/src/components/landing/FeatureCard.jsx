import Card from "../ui/Card";

export default function FeatureCard({ number, title, description }) {
  return (
    <Card>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700">
        {number}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-[#222222]">{title}</h3>
      <p className="mt-2 text-sm text-[#6F6F6F]">{description}</p>
    </Card>
  );
}
