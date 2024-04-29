import { FC, useState } from "react";
import DaylieUpdateForm from "./components/DaylieUpdateForm";
import FloatingButton from "./components/FloatingButton";
import RichTextEditor from "./components/RichTextEditor";
import SwitchAccessShortcutIcon from "@mui/icons-material/SwitchAccessShortcut";

interface LayoutProps {}

const Layout: FC<LayoutProps> = () => {
  const [editorData, setEditorData] = useState<string>("");

  const handleSubmit = (updatedEditorData: string) => {
    setEditorData(updatedEditorData);
  };

  return (
    <div className="grid grid-cols-2 bg-cream-blue rounded p-4 gap-4 w-screen h-screen">
      <div className="border rounded border-slate-700 p-4">
        <div className="form-container">
          <DaylieUpdateForm onSubmit={handleSubmit} />
        </div>
      </div>
      <div className="border h-fit rounded border-slate-700 ">
        <RichTextEditor editorData={editorData} />
      </div>
      <FloatingButton Icon={<SwitchAccessShortcutIcon />} />
    </div>
  );
};

export default Layout;
