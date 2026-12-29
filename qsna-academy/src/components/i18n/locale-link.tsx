"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { useI18n } from "@/i18n/client";
import { localizedHref } from "@/i18n/links";

type Props = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

function isInternal(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

export function LocaleLink({ href, ...props }: Props) {
  const { locale } = useI18n();
  const finalHref = isInternal(href) ? localizedHref(locale, href) : href;
  return <Link href={finalHref} {...props} />;
}
