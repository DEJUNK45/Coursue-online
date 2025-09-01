import React from 'react';

type AvatarProps = {
  name: string;
  size?: number;
};

export const Avatar = ({ name, size = 36 }: AvatarProps) => {
  const initials = (name || "?")
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className="rounded-full bg-slate-200 text-slate-700 grid place-items-center font-semibold"
      style={{ width: size, height: size }}
      title={name}
    >
      {initials}
    </div>
  );
};
