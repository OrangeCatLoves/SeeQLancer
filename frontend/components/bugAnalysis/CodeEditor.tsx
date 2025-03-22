import React, { RefObject, useEffect } from "react";
import { Editor, useMonaco } from "@monaco-editor/react";

import { format } from "sql-formatter";
import { Stack, Typography, useTheme } from "@mui/material";
import { editor } from "monaco-editor";

interface CodeEditorProps {
  code: string;
  index?: number;
  handleChange: (value?: string, index?: number) => void;
  queryEditorRefs?: RefObject<Map<number, editor.IStandaloneCodeEditor>>;
  schemaEditorRef?: RefObject<editor.IStandaloneCodeEditor | null>;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  index,
  handleChange,
  queryEditorRefs,
  schemaEditorRef,
}) => {
  const theme = useTheme();
  const monaco = useMonaco();

  useEffect(() => {
    if (!monaco) return;

    monaco.languages.registerDocumentFormattingEditProvider("sql", {
      provideDocumentFormattingEdits(model, options) {
        const formatted = format(model.getValue(), {
          tabWidth: options.tabSize || 2,
          keywordCase: "upper",
          language: "sql",
        });

        return [
          {
            range: model.getFullModelRange(),
            text: formatted,
          },
        ];
      },
    });
  }, [monaco]);

  return (
    <Stack direction="column" width={"100%"} height={"100%"}>
      {index !== undefined && (
        <Typography
          ml={2}
          mb={1}
          variant="subtitle2"
          color={theme.palette.text.secondary}
        >
          Query {index + 1}
        </Typography>
      )}
      <Editor
        defaultLanguage="sql"
        value={code}
        onChange={(value) => handleChange(value, index)}
        onMount={(editor) => {
          if (index !== undefined && queryEditorRefs) {
            queryEditorRefs.current.set(index, editor);
          } else if (schemaEditorRef) {
            schemaEditorRef.current = editor;
          }
          editor.trigger("editor", "editor.action.formatDocument", {});
        }}
        options={{
          minimap: { enabled: false },
          formatOnPaste: true,
          stickyScroll: { enabled: false },
          wordWrap: "on",
        }}
      />
    </Stack>
  );
};

export default CodeEditor;
