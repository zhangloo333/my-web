"use client";

import type { ReactNode } from "react";
import { Dropdown } from "antd";
import { emailProfiles } from "@/content/site-data";

type EmailLinkProps = {
  children?: ReactNode;
  className?: string;
};

export function EmailLink({ children, className }: EmailLinkProps) {
  const email = emailProfiles[0];

  if (!email) {
    throw new Error("At least one email profile must be configured.");
  }

  if (emailProfiles.length === 1) {
    return (
      <a href={email.href} className={className} aria-label={email.name}>
        {children ?? email.display}
      </a>
    );
  }

  return (
    <Dropdown
      trigger={["click"]}
      menu={{
        items: emailProfiles.map((profile) => ({
          key: profile.href,
          label: (
            <a href={profile.href}>
              {profile.name}: {profile.display}
            </a>
          ),
        })),
      }}
    >
      <button
        type="button"
        className={className}
        aria-label="Select email address"
        aria-haspopup="menu"
      >
        {children ?? "Select email"}
      </button>
    </Dropdown>
  );
}
