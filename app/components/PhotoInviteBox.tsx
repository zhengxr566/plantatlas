"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

// 用 <details> 展开，不依赖 JavaScript；GA 只记录展开和点击邮件链接的次数
export default function PhotoInviteBox({
  question,
  open,
  how,
  write,
  address,
  email,
  terms,
  termsHref,
  mailto,
  params,
}: {
  question: string;
  open: string;
  how: string;
  write: string;
  address: string;
  email: string;
  terms: string;
  termsHref: string;
  mailto: string;
  params: Record<string, string>;
}) {
  return (
    <details
      className="photo-invite"
      onToggle={(e) => {
        if (e.currentTarget.open) track("photo_invite_open", params);
      }}
    >
      <summary>
        <span>{question}</span>
        <span className="photo-invite-open">{open}</span>
      </summary>
      <p>{how}</p>
      <p>
        <a href={mailto} className="photo-invite-mail" onClick={() => track("photo_invite_mail", params)}>
          {write}
        </a>
      </p>
      <p className="photo-invite-note">
        {address} <strong>{email}</strong> ·{" "}
        <Link href={termsHref} className="link">
          {terms}
        </Link>
      </p>
    </details>
  );
}
