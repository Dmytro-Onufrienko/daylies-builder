import { FC, useState } from "react";
import DailyUpdateForm from "./components/DaylieUpdateForm";
import FloatingButton from "./components/FloatingButton";
import RichTextEditor from "./components/RichTextEditor";
import clsx from "clsx";

interface LayoutProps {}

const MainLayout: FC<LayoutProps> = () => {
  const [editorData, setEditorData] = useState<string>("");
  const [isFormVisible, setIsFormVisible] = useState<boolean>(true);

  const handleSubmit = (updatedEditorData: string) => {
    setEditorData(updatedEditorData);
  };

  const toggleIsFormVisible = () => {
    setIsFormVisible((isVisible) => !isVisible);
  };

  return (
    <div className={"grid lg:grid-cols-2 rounded p-4 gap-4 w-screen h-screen"}>
      <div
        className={clsx(
          "block border rounded border-slate-700 p-4 bg-slate-100",
          {
            "max-lg:hidden": !isFormVisible,
          }
        )}
      >
        <div className="form-container">
          <DailyUpdateForm onSubmit={handleSubmit} />
        </div>
      </div>
      <div
        className={clsx("block border h-full rounded border-slate-700", {
          "max-lg:hidden": isFormVisible,
        })}
      >
        <RichTextEditor editorData={editorData} />
      </div>
      <FloatingButton className="lg:hidden" onClick={toggleIsFormVisible} />
    </div>
  );
};

export default MainLayout;
