type SectionProps = {
  id?: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="py-12 md:py-16 scroll-mt-24 md:scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-5 w-1.5 rounded-full bg-gray-900" aria-hidden />
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900">{title}</h2>
        </div>
        <div className="space-y-4">{children}</div>
      </div>
    </section>
  );
}
export default Section; 