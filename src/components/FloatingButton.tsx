import { IconButton, Fab } from "@mui/material";
import { FC } from "react";
import TextSnippetOutlinedIcon from "@mui/icons-material/TextSnippetOutlined";
import FormatListNumberedRtlOutlinedIcon from "@mui/icons-material/FormatListNumberedRtlOutlined";
import clsx from "clsx";

interface FloatingButtonProps {
  onClick: () => void;
  className?: string;
  isFormVisible: boolean;
}

const fabStyle = {
  position: "absolute",
  bottom: 25,
  right: 25,
};

const FloatingButton: FC<FloatingButtonProps> = ({
  onClick,
  className,
  isFormVisible,
}) => {
  return (
    <div className={className}>
      <Fab sx={fabStyle} color="primary" aria-label="add">
        <IconButton className={clsx(className)} onClick={onClick}>
          {isFormVisible ? (
            <TextSnippetOutlinedIcon />
          ) : (
            <FormatListNumberedRtlOutlinedIcon />
          )}
        </IconButton>
      </Fab>
    </div>
  );
};

export default FloatingButton;
