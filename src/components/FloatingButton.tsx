import { IconButton, Fab } from "@mui/material";
import { FC } from "react";
import SwitchAccessShortcutIcon from "@mui/icons-material/SwitchAccessShortcut";
import clsx from "clsx";

interface FloatingButtonProps {
  onClick: () => void;
  className?: string;
}

const fabStyle = {
  position: "absolute",
  bottom: 16,
  right: 16,
};

const FloatingButton: FC<FloatingButtonProps> = ({ onClick, className }) => {
  return (
    <div className={className}>
      <Fab sx={fabStyle} color="primary" aria-label="add">
        <IconButton className={clsx(className)} onClick={onClick}>
          <SwitchAccessShortcutIcon />
        </IconButton>
      </Fab>
    </div>
  );
};

export default FloatingButton;
