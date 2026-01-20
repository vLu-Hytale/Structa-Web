import { useState } from "react";

type TextButtonProps = {
    text: string;
    variant?: "subtle" | "primary";
    accentColor?: "yellow" | "blue";

    backgroundColor?: string;
    textColor?: string;
    textSize?: number;
    borderColor?: string;

    hoverColor?: string;

    clickFunction?: React.MouseEventHandler<HTMLButtonElement>;
    disabledAfterClick?: boolean;
    disabled?: boolean;
    stretch?: boolean;
}

const TextButton: React.FC<TextButtonProps> = ({
    text,
    variant = "subtle",
    accentColor = "blue",
    backgroundColor,
    textColor,
    textSize = 20,
    borderColor,
    hoverColor,
    clickFunction,
    disabledAfterClick = true,
    disabled = false,
    stretch = true
}) => {
    // Determine accent classes based on accentColor prop - use full class names for Tailwind
    const getBackgroundColor = () => {
        if (backgroundColor) return backgroundColor;
        if (variant === "primary") {
            return accentColor === "yellow" ? "bg-accent border-3" : "bg-accent-secondary border-3";
        }
        return accentColor === "yellow" ? "bg-accent/5 border-3" : "bg-accent-secondary/5 border-3";
    };

    const getTextColor = () => {
        if (textColor) return textColor;
        if (variant === "primary") return "text-white";
        return accentColor === "yellow" ? "text-accent" : "text-accent-secondary";
    };

    const getBorderColor = () => {
        if (borderColor) return borderColor;
        if (variant === "primary") {
            return accentColor === "yellow" ? "border-accent" : "border-accent-secondary";
        }
        return accentColor === "yellow" ? "border-accent/40" : "border-accent-secondary/40";
    };

    const getHoverColor = () => {
        if (hoverColor) return hoverColor;
        if (variant === "primary") return "hover:brightness-120 hover:shadow-lg";
        return accentColor === "yellow" ? "hover:bg-accent/20" : "hover:bg-accent-secondary/20";
    };

    const finalBackgroundColor = getBackgroundColor();
    const finalTextColor = getTextColor();
    const finalBorderColor = getBorderColor();
    const finalHoverColor = getHoverColor();
    
    const [internalDisabled, setInternalDisabled] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const isDisabled = disabled || internalDisabled;

    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
        if (disabledAfterClick) {
            setInternalDisabled(true);
        }
        clickFunction?.(e);
    }

    return (
        <div 
            style={{
                flex: stretch ? "1 1 0%" : undefined,
                minWidth: stretch ? 0 : undefined,
                maxWidth: stretch ? "34rem" : undefined,
            }}
        >
            <button
                type="button"
                disabled={isDisabled}
                onClick={handleClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={[
                    finalBackgroundColor,
                    finalBorderColor,
                    "border-solid",

                    finalTextColor,
                    "font-inter font-[575]",

                    finalHoverColor,
                    "transition-all duration-150",

                    "active:scale-[0.98] w-full",
                    "disabled:pointer-events-none disabled:opacity-55"
                ].join(" ")}

                style={{
                    fontSize: `${textSize}px`,

                    paddingLeft: `1.75em`,
                    paddingRight: `1.75em`,
                    paddingTop: `0.50em`,
                    paddingBottom: `0.50em`,

                    borderRadius: `0.75em`,
                    borderWidth: '2px',
                }}
            >
                {text}
            </button>
        </div>
    )
}

export default TextButton;
