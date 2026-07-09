export interface ButtonProps {
  variant?: ButtonType;
  fullWidth?: boolean;
  type?: "button" | "submit";
  size?: "small" | "standart";
}

export type ButtonType = "blue" | "gunmetal" | "ghost" | "purple";
