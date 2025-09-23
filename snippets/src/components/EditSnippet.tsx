// components/EditSnippet.tsx
"use client";
import { Editor } from "@monaco-editor/react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { saveEditedSnippet } from "@/actions";

// define your own prop type instead of importing from @prisma/client
type SnippetProps = {
  id: number;
  code: string;
  title?: string;
  // add other fields you actually use
};

export default function EditSnippet({ snippet }: { snippet: SnippetProps }) {
  const [code, setCode] = useState(snippet.code);
  const changeEventHandler = (value:string='') =>{
    setCode(value)
  }
  const saveSnippet = saveEditedSnippet.bind(null, snippet.id, code);

  return (
    <div className="md:px-32 md:py-14">
      <form action={saveSnippet}>
        <Button type='submit' className="bg-black/90 cursor-pointer text-white my-4 mx-4">
        Save
      </Button>
      <h2 className="ml-3 mb-2 text-xl font-semibold">Code Editor</h2>
      <div>
        {" "}
        <Editor
          height="60vh"
          theme="vs-dark"
          defaultLanguage="javascript"
          defaultValue={code}
          onChange={changeEventHandler}
        />
      </div>
      </form>
    </div>
  );
}
