import Link from "next/link";

interface Props {
  label: string;
  href: string;
}

export function InlineCTA({ label, href }: Props) {
  return (
    <div className="bg-[#F4F4F1] border-t border-black/[0.06] py-8">
      <div className="container-max flex justify-center">
        <Link href={href} className="btn-primary h-[44px] px-8 text-[13px]">
          {label}
        </Link>
      </div>
    </div>
  );
}
