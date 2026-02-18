"use client";

import { useState, useEffect } from "react";
import { Languages, Loader2, Save, Check } from "lucide-react";
import { useDarkMode } from "../layout";

interface ContentItem { id: string; key: string; section: string; label: string; value: string; }

const sectionLabels: Record<string, string> = {
  hero: "Hero Section", about: "About Section", services: "Services Section",
  contact: "Contact Section", footer: "Footer Section", general: "General",
};
const sectionOrder = ["hero", "about", "services", "contact", "footer", "general"];

export default function ContentPage() {
  const { dark } = useDarkMode();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [edited, setEdited] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/admin/content").then((r) => r.json()).then((d) => {
      if (Array.isArray(d)) setItems(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleChange = (id: string, value: string) => {
    setEdited((prev) => ({ ...prev, [id]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const updates = Object.entries(edited).map(([id, value]) => ({ id, value }));
    if (updates.length > 0) {
      await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: updates }),
      });
    }
    setSaving(false);
    setSaved(true);
    setEdited({});
    // Refresh
    const d = await fetch("/api/admin/content").then((r) => r.json());
    if (Array.isArray(d)) setItems(d);
  };

  // Group by section
  const grouped: Record<string, ContentItem[]> = {};
  items.forEach((item) => {
    if (!grouped[item.section]) grouped[item.section] = [];
    grouped[item.section].push(item);
  });

  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-4 py-2.5 rounded-xl border ${dark ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-white border-gray-200 text-gray-900"} focus:border-[#1B8F7E] outline-none text-sm`;
  const hasChanges = Object.keys(edited).length > 0;

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${textMain}`}>Site Content (LANG)</h1>
          <p className={`text-sm mt-1 ${textSub}`}>Edit website text — hero, about, services, contact, footer sections</p>
        </div>
        <button onClick={handleSave} disabled={saving || !hasChanges}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            hasChanges
              ? "bg-[#1B8F7E] text-white hover:bg-[#14665E] shadow-lg"
              : saved
              ? "bg-green-100 text-green-700"
              : `${dark ? "bg-gray-700 text-gray-500" : "bg-gray-100 text-gray-400"}`
          }`}>
          {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : <Save size={16} />}
          {saving ? "Saving..." : saved ? "Saved!" : hasChanges ? `Save ${Object.keys(edited).length} Changes` : "No Changes"}
        </button>
      </div>

      {/* Info Banner */}
      <div className={`${dark ? "bg-[#1B8F7E]/10 border-[#1B8F7E]/30" : "bg-[#e6f5f2] border-[#c5e8df]"} border rounded-2xl p-4`}>
        <div className="flex items-start gap-3">
          <Languages size={20} className="text-[#1B8F7E] flex-shrink-0 mt-0.5" />
          <div>
            <p className={`text-sm font-medium ${textMain}`}>Website Content Editor</p>
            <p className={`text-xs mt-1 ${textSub}`}>
              Edit the text content that appears on your website. Changes take effect after saving.
              The key names are used internally — edit the values to update what visitors see.
            </p>
          </div>
        </div>
      </div>

      {/* Sections */}
      {sectionOrder.map((section) => {
        const sectionItems = grouped[section];
        if (!sectionItems || sectionItems.length === 0) return null;

        return (
          <div key={section} className={`${cardBg} rounded-2xl border shadow-sm overflow-hidden`}>
            <div className={`px-6 py-4 border-b ${dark ? "border-gray-700 bg-gray-800/50" : "border-gray-100 bg-gray-50/50"}`}>
              <h2 className={`font-semibold ${textMain}`}>{sectionLabels[section] || section}</h2>
            </div>
            <div className="p-6 space-y-5">
              {sectionItems.map((item) => {
                const currentValue = edited[item.id] !== undefined ? edited[item.id] : item.value;
                const isEdited = edited[item.id] !== undefined;
                const isLong = item.value.length > 100;

                return (
                  <div key={item.id}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <label className={`text-sm font-medium ${textSub}`}>{item.label || item.key}</label>
                      <code className={`text-[10px] px-1.5 py-0.5 rounded ${dark ? "bg-gray-700 text-gray-500" : "bg-gray-100 text-gray-400"}`}>{item.key}</code>
                      {isEdited && <span className="text-[10px] font-medium text-[#1B8F7E] bg-[#e6f5f2] px-1.5 py-0.5 rounded">modified</span>}
                    </div>
                    {isLong ? (
                      <textarea value={currentValue} onChange={(e) => handleChange(item.id, e.target.value)}
                        rows={3} className={`${inputCls} resize-none ${isEdited ? "border-[#1B8F7E] ring-1 ring-[#1B8F7E]/20" : ""}`} />
                    ) : (
                      <input value={currentValue} onChange={(e) => handleChange(item.id, e.target.value)}
                        className={`${inputCls} ${isEdited ? "border-[#1B8F7E] ring-1 ring-[#1B8F7E]/20" : ""}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Sticky Save Bar */}
      {hasChanges && (
        <div className={`fixed bottom-0 left-0 right-0 ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-t px-6 py-4 z-40 flex items-center justify-between`}>
          <p className={`text-sm ${textSub}`}>{Object.keys(edited).length} unsaved changes</p>
          <button onClick={handleSave} disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#1B8F7E] text-white text-sm font-medium hover:bg-[#14665E] flex items-center gap-2">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save All Changes
          </button>
        </div>
      )}
    </div>
  );
}
