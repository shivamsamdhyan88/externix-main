"use client";

import { useRef, useCallback } from "react";
import {
  Bold, Italic, Underline, List, ListOrdered, Heading1, Heading2,
  Heading3, Link, Image, AlignLeft, AlignCenter, AlignRight, Code, Quote, Undo, Redo, Type,
} from "lucide-react";

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  dark?: boolean;
}

function ToolBtn({ icon: Icon, cmd, arg, title, dark }: { icon: typeof Bold; cmd: string; arg?: string; title: string; dark?: boolean }) {
  const exec = () => {
    document.execCommand(cmd, false, arg);
  };
  return (
    <button type="button" onClick={exec} title={title}
      className={`p-1.5 rounded-lg transition-colors ${dark ? "hover:bg-gray-600 text-gray-300" : "hover:bg-gray-200 text-gray-600"}`}>
      <Icon size={16} />
    </button>
  );
}

export default function RichEditor({ value, onChange, placeholder = "Start writing...", dark = false }: RichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const insertLink = () => {
    const url = prompt("Enter URL:");
    if (url) document.execCommand("createLink", false, url);
  };

  const insertImage = () => {
    const url = prompt("Enter image URL:");
    if (url) document.execCommand("insertImage", false, url);
  };

  return (
    <div className={`rounded-xl border ${dark ? "border-gray-600 bg-gray-700" : "border-gray-200 bg-white"} overflow-hidden`}>
      {/* Toolbar */}
      <div className={`flex flex-wrap items-center gap-0.5 px-3 py-2 border-b ${dark ? "border-gray-600 bg-gray-750" : "border-gray-100 bg-gray-50"}`}>
        <ToolBtn icon={Bold} cmd="bold" title="Bold" dark={dark} />
        <ToolBtn icon={Italic} cmd="italic" title="Italic" dark={dark} />
        <ToolBtn icon={Underline} cmd="underline" title="Underline" dark={dark} />
        <div className={`w-px h-5 mx-1 ${dark ? "bg-gray-600" : "bg-gray-200"}`} />
        <ToolBtn icon={Heading1} cmd="formatBlock" arg="h1" title="Heading 1" dark={dark} />
        <ToolBtn icon={Heading2} cmd="formatBlock" arg="h2" title="Heading 2" dark={dark} />
        <ToolBtn icon={Heading3} cmd="formatBlock" arg="h3" title="Heading 3" dark={dark} />
        <ToolBtn icon={Type} cmd="formatBlock" arg="p" title="Paragraph" dark={dark} />
        <div className={`w-px h-5 mx-1 ${dark ? "bg-gray-600" : "bg-gray-200"}`} />
        <ToolBtn icon={List} cmd="insertUnorderedList" title="Bullet List" dark={dark} />
        <ToolBtn icon={ListOrdered} cmd="insertOrderedList" title="Numbered List" dark={dark} />
        <ToolBtn icon={Quote} cmd="formatBlock" arg="blockquote" title="Quote" dark={dark} />
        <ToolBtn icon={Code} cmd="formatBlock" arg="pre" title="Code Block" dark={dark} />
        <div className={`w-px h-5 mx-1 ${dark ? "bg-gray-600" : "bg-gray-200"}`} />
        <ToolBtn icon={AlignLeft} cmd="justifyLeft" title="Align Left" dark={dark} />
        <ToolBtn icon={AlignCenter} cmd="justifyCenter" title="Align Center" dark={dark} />
        <ToolBtn icon={AlignRight} cmd="justifyRight" title="Align Right" dark={dark} />
        <div className={`w-px h-5 mx-1 ${dark ? "bg-gray-600" : "bg-gray-200"}`} />
        <button type="button" onClick={insertLink} title="Insert Link"
          className={`p-1.5 rounded-lg transition-colors ${dark ? "hover:bg-gray-600 text-gray-300" : "hover:bg-gray-200 text-gray-600"}`}>
          <Link size={16} />
        </button>
        <button type="button" onClick={insertImage} title="Insert Image"
          className={`p-1.5 rounded-lg transition-colors ${dark ? "hover:bg-gray-600 text-gray-300" : "hover:bg-gray-200 text-gray-600"}`}>
          <Image size={16} />
        </button>
        <div className={`w-px h-5 mx-1 ${dark ? "bg-gray-600" : "bg-gray-200"}`} />
        <ToolBtn icon={Undo} cmd="undo" title="Undo" dark={dark} />
        <ToolBtn icon={Redo} cmd="redo" title="Redo" dark={dark} />
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }}
        data-placeholder={placeholder}
        className={`min-h-[300px] max-h-[500px] overflow-y-auto px-4 py-3 text-sm leading-relaxed outline-none ${
          dark ? "text-gray-100" : "text-gray-900"
        } prose prose-sm max-w-none [&:empty]:before:content-[attr(data-placeholder)] [&:empty]:before:text-gray-400 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mb-2 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-[#1B8F7E] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-500 [&_pre]:bg-gray-100 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:text-sm [&_a]:text-[#1B8F7E] [&_a]:underline [&_img]:max-w-full [&_img]:rounded-lg [&_img]:my-3`}
      />
    </div>
  );
}
