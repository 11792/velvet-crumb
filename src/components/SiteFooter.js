export default function SiteFooter() {
  return (
    <footer className="bg-[#4A4A4A] px-4 py-12 text-[#FFF8F5] md:px-10">
      <div className="mx-auto max-w-6xl">
        <h3 className="script-font text-4xl">Velvet Crumb</h3>
        <p className="mt-2 text-[#FFF8F5]/85">For life&apos;s sweetest moments</p>
        <div className="mt-6 grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
          <p>London • Surrey • Available for travel</p>
          <a href="mailto:hello@velvetcrumb.com" className="gold-link w-fit">
            hello@velvetcrumb.com
          </a>
          <p>IG • Pinterest</p>
        </div>
        <p className="mt-8 text-xs text-[#FFF8F5]/70">© 2026 Velvet Crumb Atelier</p>
      </div>
    </footer>
  );
}
