import React, { RefObject, useEffect } from "react";
import { Editor, useMonaco } from "@monaco-editor/react";

import { format } from "sql-formatter";
import { Stack } from "@mui/material";
import { editor } from "monaco-editor";
import { dbmsToDialectMap } from "@/data";
import { DBMS, SqlFormatterDialect } from "@/types";

interface CodeEditorProps {
  dbms: DBMS;
  code: string;
  index?: number;
  handleChange: (value?: string) => void;
  queryEditorRef?: RefObject<editor.IStandaloneCodeEditor | null>;
}

export function tryFormatWithFallbacks(
  sql: string,
  dbms: DBMS,
  tabWidth = 2
): string | null {
  const dialect: SqlFormatterDialect = dbmsToDialectMap[dbms] ?? "sql";
  try {
    return format(sql, {
      keywordCase: "upper",
      tabWidth,
      language: dialect,
    });
  } catch (err) {
    console.warn(
      `Primary formatting with "${dialect}" failed. Falling back to "sql".`,
      err
    );
    try {
      return format(sql, {
        keywordCase: "upper",
        tabWidth,
        language: "sql",
      });
    } catch (fallbackErr) {
      console.warn("Fallback formatting also failed", fallbackErr);
      return null;
    }
  }
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  dbms,
  code,
  handleChange,
  queryEditorRef,
}) => {
  const monaco = useMonaco();

  useEffect(() => {
    if (!monaco) return;
    const disposable = monaco.languages.registerDocumentFormattingEditProvider(
      "sql",
      {
        provideDocumentFormattingEdits(model, options) {
          const sql = model.getValue();
          const formatted = tryFormatWithFallbacks(sql, dbms, options.tabSize);

          return formatted
            ? [{ range: model.getFullModelRange(), text: formatted }]
            : [];
        },
      }
    );
    return () => {
      disposable.dispose();
    };
  }, [monaco, dbms]);

  return (
    <Stack direction="column" width={"100%"} height={"100%"}>
      <Editor
        defaultLanguage="sql"
        value={code}
        onChange={(value) => handleChange(value)}
        onMount={(editor) => {
          if (queryEditorRef) {
            queryEditorRef.current = editor;
          }
          try {
            editor.trigger("editor", "editor.action.formatDocument", {});
            editor.setScrollTop(0);
          } catch (e) {
            console.warn("Format trigger failed:", e);
          }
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
