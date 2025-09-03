"use client";

interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "error" | "success";
  text?: string;
  className?: string;
}

export default function StatusBadge({
  status,
  text,
  className = ""
}: StatusBadgeProps) {
  const statusConfig = {
    active: {
      classes: "bg-green-100 text-green-800",
      defaultText: "Active"
    },
    inactive: {
      classes: "bg-gray-100 text-gray-800",
      defaultText: "Inactive"
    },
    pending: {
      classes: "bg-yellow-100 text-yellow-800",
      defaultText: "Pending"
    },
    error: {
      classes: "bg-red-100 text-red-800",
      defaultText: "Error"
    },
    success: {
      classes: "bg-green-100 text-green-800",
      defaultText: "Success"
    }
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.classes} ${className}`}>
      {text || config.defaultText}
    </span>
  );
}
