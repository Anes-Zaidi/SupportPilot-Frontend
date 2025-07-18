"use client";

import Link from "next/link";
import { getFallback } from "../app/lib/util";
import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "../app/lib/util";

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };



type AvatarProps = {
  picture: string | undefined;
  name: string;
  size?: number;
  link?: string;
};

export default function AvatarImg({ picture, name, size, link }: AvatarProps) {
  const sizeStyle = size ? { height: `${size}px`, width: `${size}px` } : {};
  return (
    <Link href={link || ""}>
      <Avatar
        className="h-24 w-24 bg-gradient-to-br from-indigo-100 to-purple-100 border-gray-200 border-1"
        style={sizeStyle}
      >
        <AvatarImage
          src={picture}
          alt={name}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <AvatarFallback>{getFallback(name)}</AvatarFallback>
      </Avatar>
    </Link>
  );
}
