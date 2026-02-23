import Link from "next/link";

interface ButtonProps {
  variant?: "fill" | "outline";
  size?: "sm" | "md" | "lg"; // Added size prop
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "fill",
  size = "md", // Default to medium
  href,
  onClick,
  children,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all rounded-full";

  // Size variants scaffold
  const sizeStyles: Record<string, string> = {
    sm: "px-4 h-9 text-sm",
    md: "px-5 h-12 text-sm",
    lg: "px-6 h-14 text-sm",
  };

  const variantStyles = {
    fill: "bg-accent text-background",
    outline: "bg-background text-foreground border border-foreground/5",
  };

  // Compose styles with size
  const styles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
