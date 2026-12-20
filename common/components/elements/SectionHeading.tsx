interface SectionHeadingProps {
  title: string;
  icon?: React.ReactNode;
  className?: string;
}

const SectionHeading = ({
  title,
  icon,
  className = "",
}: SectionHeadingProps) => {
  return (
    <div
      className={`flex items-center gap-2.5 font-display text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50 ${className}`}
    >
      {icon ? <i className="flex h-6 w-6 items-center justify-center text-forest-700 not-italic dark:text-forest-300">{icon}</i> : null}
      <h2 className="capitalize">{title}</h2>
    </div>
  );
};

export default SectionHeading;
