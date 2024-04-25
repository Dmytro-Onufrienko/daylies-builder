import { FC, useEffect, useState } from "react";
import { ContentState, EditorState, convertFromHTML } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

interface RichTextEditorProps {
  editorData: string;
}

const RichTextEditor: FC<RichTextEditorProps> = ({ editorData }) => {
  const [editorState, setEditorState] = useState<EditorState>(() =>
    EditorState.createEmpty()
  );

  useEffect(() => {
    const blocksFromHTML = convertFromHTML(editorData);
    const state = ContentState.createFromBlockArray(
      blocksFromHTML.contentBlocks,
      blocksFromHTML.entityMap
    );

    setEditorState(EditorState.createWithContent(state));
  }, [editorData]);

  return (
    <Editor
      editorClassName="h-full bg-cream-orange px-4"
      wrapperClassName="h-fit-content"
      editorState={editorState}
      onEditorStateChange={setEditorState}
    />
  );
};

export default RichTextEditor;
