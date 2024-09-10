import { FC, useEffect, useState } from "react";
import { ContentState, EditorState, convertFromHTML  } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { IconButton, Fab } from "@mui/material";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

interface RichTextEditorProps {
  editorData: string;
}

const fabStyle = {
  position: "absolute",
  top: 75,
  right: 50,
};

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

  const copyContent = () => {
    const contentState = editorState.getCurrentContent();
    const text = contentState.getPlainText()
    navigator.clipboard.writeText(text).then(() => {
      alert("Content copied to clipboard!");
    });
  };

  return (
    <>
      <Fab sx={fabStyle} color="primary" aria-label="add">
        <IconButton onClick={copyContent}>
          <ContentCopyIcon />
        </IconButton>
      </Fab>
      <Editor
        toolbar={{
          options: [
            "inline",
            "fontSize",
            "list",
            "textAlign",
            "link",
          ],
        }}
        toolbarClassName="m-0 bg-slate-100 rounded"
        editorClassName="flex-1 px-4 rounded"
        wrapperClassName="flex flex-col h-full bg-slate-100 rounded"
        editorState={editorState}
        onEditorStateChange={setEditorState}
      />
    </>
  );
};

export default RichTextEditor;
