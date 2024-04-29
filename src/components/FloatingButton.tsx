import { Fab } from "@mui/material";
import { FC, ReactElement } from "react";

interface FloatingButtonProps {
  Icon: ReactElement;
}

const fabStyle = {
  position: "absolute",
  bottom: 16,
  right: 16,
};

const FloatingButton: FC<FloatingButtonProps> = ({ Icon }) => {
  return (
    <Fab sx={fabStyle} color="primary" aria-label="add">
      {Icon}
    </Fab>
  );
};

export default FloatingButton;
