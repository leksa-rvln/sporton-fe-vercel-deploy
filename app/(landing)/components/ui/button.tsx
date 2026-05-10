import { HtmlHTMLAttributes } from "react";

type TButtonProps = {
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "dark" | "ghost";
    size?: "normal" | "small";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
    children, 
    className, 
    variant = "primary", 
    size = "normal", 
    ...props
}: TButtonProps) => {
    const baseStyles =
  "inline-flex gap-2 duration-300 justify-center items-center cursor-pointer hover:scale-105 rounded-md font-medium";
    const variants = {
        primary: 'bg-[var(--primary)] text-white hover:opacity-90',
        dark: 'bg-[var(--dark)] text-white hover:opacity-85',
        ghost: 'bg-transparent hover:bg-gray-100 text-dark',
    }

    const sizes = {
        normal: "py-4 px-9",
        small: "py-[10px] px-7",
    }
    return (
        <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}> 
        {children}
        </button>
    );
};

export default Button;