"use client";
import React from "react";
import Link from "next/link";

interface ActionCardProps {
  icon: string;
  title: string;
  description?: string;
  href?: string;
  onClick?: () => void;
}

const ActionCard: React.FC<ActionCardProps> = ({
  icon,
  title,
  description,
  href,
  onClick,
}) => {
  return href ? (
    <Link href={href} className="w-full" onClick={onClick}>
      <div
        className="flex flex-col items-center cursor-pointer p-8 border rounded-2xl
                      hover:-translate-y-2 hover:border-amber-300
                      duration-150"
      >
        <h2 className="text-3xl">{icon}</h2>
        <h3 className="my-2">{title}</h3>
        {description && <p className="text-sm opacity-50">{description}</p>}
      </div>
    </Link>
  ) : (
    <button
      onClick={onClick}
      className="w-full flex flex-col items-center cursor-pointer p-8 border rounded-2xl
                      hover:-translate-y-2 hover:border-amber-300
                      duration-150"
    >
      <h2 className="text-3xl">{icon}</h2>
      <h3 className="my-2">{title}</h3>
      {description && <p className="text-sm opacity-50">{description}</p>}
    </button>
  );
};

export default ActionCard;
