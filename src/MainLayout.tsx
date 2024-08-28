import { FC, useState } from "react";
import FloatingButton from "./components/FloatingButton";
import RichTextEditor from "./components/RichTextEditor";
import clsx from "clsx";
import DailyUpdateForm from "./components/DailyUpdateForm";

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
    <div
      className={
        "grid lg:grid-cols-2 max-lg:block rounded p-4 gap-4 w-screen h-screen"
      }
    >
      <div
        className={clsx(
          "h-full overflow-hidden block border rounded border-slate-700 bg-slate-100",
          {
            "max-lg:hidden max-lg:h-0": !isFormVisible,
          }
        )}
      >
        <div className="h-full flex p-4 pt-0">
          <DailyUpdateForm onSubmit={handleSubmit} />
        </div>
      </div>
      <div
        className={clsx(
          "block border h-full rounded border-slate-700 overflow-hidden",
          {
            "max-lg:hidden max-lg:h-0": isFormVisible,
          }
        )}
      >
        <RichTextEditor editorData={editorData} />
      </div>
      <FloatingButton
        isFormVisible={isFormVisible}
        className="lg:hidden"
        onClick={toggleIsFormVisible}
      />
    </div>
  );
};

export default MainLayout;
