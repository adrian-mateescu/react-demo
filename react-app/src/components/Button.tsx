interface Props {
  children: string;
  color?: "solid" | "outline" | " subtle" | "text";
  theme?:
    | "primary"
    | "access"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "inverse"
    | "secondary";
  onClick: () => void;
}

const Button = ({
  children,
  onClick,
  color = "solid",
  theme = "primary",
}: Props) => {
  return (
    <div>
      <button
        type="button"
        className={"btn-" + color + " " + "theme-" + theme}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
