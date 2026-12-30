export function StatementSection() {
  return (
    <section
      aria-label="Brand statement"
      className="flex min-h-[68vh] w-full flex-col items-center justify-center bg-[#1D1A16] px-6 py-28 text-center text-[#FBF5EA] sm:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-[1040px]">
        <h2
          className="font-display-optical text-balance font-extrabold leading-[0.93] tracking-[-0.048em]"
          style={{ fontSize: 'clamp(3rem, 8.2vw, 7.25rem)' }}
        >
          bold coffee &amp; warm pastry.
        </h2>
        <p className="mx-auto mt-8 max-w-[540px] text-base font-medium leading-relaxed text-[#FBF5EA]/75 sm:text-xl">
          Rich coffee, baked brownie, golden basbosa, silky sauces and warm cinnamon layers. That is the whole list.
        </p>
      </div>
    </section>
  );
}
