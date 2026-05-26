import Link from "next/link";

interface Props {
  label: string;
  href: string;
}

export function InlineCTALight({ label, href }: Props) {
  return (
    <div className="py-10" style={{ background: "linear-gradient(to bottom, #EEECEA, #F5F3EE 40%, #F5F3EE 60%, #EEECEA)" }}>
      <div className="container-max flex items-center justify-center gap-8">
        <div className="hidden sm:block h-px flex-1 max-w-[120px]" style={{ background: "linear-gradient(to right, transparent, rgba(0,0,0,0.10))" }} />
        <Link href={href} className="btn-primary h-[50px] px-10 text-[14px]">
          {label}
        </Link>
        <div className="hidden sm:block h-px flex-1 max-w-[120px]" style={{ background: "linear-gradient(to left, transparent, rgba(0,0,0,0.10))" }} />
      </div>
    </div>
  );
}
