interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <div className="py-20 text-center">

      <h1 className="text-5xl font-bold">
        {title}
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-lg text-[var(--muted)]">
        {subtitle}
      </p>

    </div>
  );
}