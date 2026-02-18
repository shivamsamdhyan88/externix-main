"use client";

import { useState, useEffect } from "react";
import { History, Loader2, ChevronLeft, ChevronRight, FileText, CalendarCheck, MessageSquare, LogIn, Trash2, RefreshCw } from "lucide-react";
import { useDarkMode } from "../layout";

interface Log {
  id: string; adminEmail: string; action: string; entity: string;
  entityId: string; details: string; createdAt: string;
}

const actionIcons: Record<string, typeof FileText> = {
  login: LogIn, status_change: RefreshCw, bulk_status_change: RefreshCw,
  delete: Trash2, bulk_delete: Trash2,
};
const actionColors: Record<string, string> = {
  login: "bg-blue-100 text-blue-700", logout: "bg-gray-100 text-gray-700",
  status_change: "bg-yellow-100 text-yellow-700", bulk_status_change: "bg-purple-100 text-purple-700",
  delete: "bg-red-100 text-red-700", bulk_delete: "bg-red-100 text-red-700",
  create: "bg-green-100 text-green-700",
};
const entityIcons: Record<string, typeof FileText> = {
  application: FileText, consultation: CalendarCheck, contact: MessageSquare, admin: LogIn,
};

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function ActivityPage() {
  const { dark } = useDarkMode();
  const [logs, setLogs] = useState<Log[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const limit = 20;

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/activity?page=${page}&limit=${limit}`)
      .then((r) => r.json())
      .then((d) => { setLogs(d.logs || []); setTotal(d.total || 0); setLoading(false); })
      .catch(() => setLoading(false));
  }, [page]);

  const totalPages = Math.ceil(total / limit);
  const cardBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textMain = dark ? "text-gray-100" : "text-gray-900";
  const textSub = dark ? "text-gray-400" : "text-gray-500";

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${textMain}`}>Activity Log</h1>
        <p className={`text-sm mt-1 ${textSub}`}>Track all admin actions and changes</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64"><Loader2 size={32} className="animate-spin text-[#1B8F7E]" /></div>
      ) : logs.length === 0 ? (
        <div className={`${cardBg} rounded-2xl border shadow-sm px-6 py-12 text-center`}>
          <History size={40} className="mx-auto mb-3 text-gray-300" />
          <p className={`font-medium ${textSub}`}>No activity yet</p>
          <p className={`text-xs mt-1 ${textSub}`}>Actions will be tracked automatically</p>
        </div>
      ) : (
        <div className="space-y-3">
          {logs.map((log) => {
            const ActionIcon = actionIcons[log.action] || RefreshCw;
            const EntityIcon = entityIcons[log.entity] || History;
            return (
              <div key={log.id} className={`${cardBg} rounded-xl border shadow-sm p-4 flex items-start gap-4`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${actionColors[log.action] || "bg-gray-100 text-gray-700"}`}>
                  <ActionIcon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-medium ${textMain}`}>{log.adminEmail}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${actionColors[log.action] || "bg-gray-100 text-gray-700"}`}>
                      {log.action.replace(/_/g, " ")}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[#1B8F7E] font-medium">
                      <EntityIcon size={12} />
                      {log.entity}
                    </span>
                  </div>
                  {log.details && <p className={`text-sm mt-1 ${textSub}`}>{log.details}</p>}
                  <p className={`text-xs mt-1 ${textSub}`}>{fmtDate(log.createdAt)}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className={`text-xs ${textSub}`}>Page {page} of {totalPages} ({total} entries)</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className={`p-2 rounded-lg disabled:opacity-30 ${dark ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
              <ChevronLeft size={16} className={textSub} />
            </button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className={`p-2 rounded-lg disabled:opacity-30 ${dark ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
              <ChevronRight size={16} className={textSub} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
