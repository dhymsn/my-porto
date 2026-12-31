// src/components/AdminDashboardClient.tsx
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Activity, Mail, LogOut, CheckCircle2, Trash2, RefreshCw, ExternalLink, X, Building2, CalendarClock, Wallet, AlignJustify, ChevronsUpDown, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { notify } from "@/components/ToastNotify";

type TabKey = "dashboard" | "logs" | "contacts";
type ContactFilter = "all" | "unread" | "read";
type SortDir = "asc" | "desc";

interface ContactRow {
  id: number;
  inquiry_type: "consulting" | "general";
  name: string;
  email: string;
  company: string | null;
  subject: string;
  budget: string | null;
  timeline: string | null;
  message: string;
  status: "unread" | "read";
  created_at: string;
}

interface LogRow {
  id: number;
  actor_email: string;
  action: string;
  target_type: string | null;
  target_id: string | null;
  details: string | null;
  continents: string | null;
  country: string | null;
  created_at: string;
}

interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

interface DataTableColumn<T> {
  key: string;
  label: string;
  sortKey?: string;
  align?: "left" | "right" | "center";
  render: (row: T, rowIndex: number) => ReactNode;
}

const DEFAULT_PAGINATION: PaginationMeta = {
  page: 1,
  pageSize: 10,
  total: 0,
  totalPages: 1,
};

function SortIcon({
  columnKey,
  sortBy,
  sortDir,
}: {
  columnKey?: string;
  sortBy: string;
  sortDir: SortDir;
}) {
  if (!columnKey) return null;
  if (sortBy !== columnKey) {
    return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  }
  return sortDir === "asc" ? (
    <ChevronUp className="w-3.5 h-3.5 text-slate-700 shrink-0" />
  ) : (
    <ChevronDown className="w-3.5 h-3.5 text-slate-700 shrink-0" />
  );
}

function ServerDataTable<T extends { id: number | string }>({
  title,
  columns,
  rows,
  loading,
  emptyText,
  search,
  onSearchChange,
  pagination,
  onPageSizeChange,
  onPageChange,
  sortBy,
  sortDir,
  onSort,
  onRowClick,
  toolbarExtra,
}: {
  title: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  loading: boolean;
  emptyText: string;
  search: string;
  onSearchChange: (val: string) => void;
  pagination: PaginationMeta;
  onPageSizeChange: (size: number) => void;
  onPageChange: (page: number) => void;
  sortBy: string;
  sortDir: SortDir;
  onSort: (sortKey: string) => void;
  onRowClick?: (row: T) => void;
  toolbarExtra?: ReactNode;
}) {
  const start =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.pageSize + 1;
  const end = Math.min(pagination.total, pagination.page * pagination.pageSize);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
      {/* Card Title */}
      <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {toolbarExtra}
      </div>

      {/* entries per page & Search */}
      <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-700">
          <select
            value={pagination.pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            aria-label="Entries per page"
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:outline-none focus:border-slate-500 cursor-pointer"
          >
            {[10, 25, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>entries per page</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-700">
          <label htmlFor={`dt-search-${title}`} className="shrink-0">
            Search:
          </label>
          <input
            id={`dt-search-${title}`}
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full sm:w-56 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:outline-none focus:border-slate-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border-t border-slate-200">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-[#f3f4f6] border-b border-slate-200 text-slate-800 font-semibold">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3.5 whitespace-nowrap ${
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  }`}
                >
                  {col.sortKey ? (
                    <button
                      type="button"
                      onClick={() => onSort(col.sortKey!)}
                      className={`inline-flex items-center gap-2 hover:text-slate-950 cursor-pointer ${
                        col.align === "right"
                          ? "flex-row-reverse ml-auto"
                          : col.align === "center"
                          ? "mx-auto justify-center"
                          : "justify-start"
                      }`}
                    >
                      <span>{col.label}</span>
                      <SortIcon
                        columnKey={col.sortKey}
                        sortBy={sortBy}
                        sortDir={sortDir}
                      />
                    </button>
                  ) : (
                    <span>{col.label}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  Loading data...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`hover:bg-slate-50/80 align-top transition-colors ${
                    onRowClick ? "cursor-pointer" : ""
                  }`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3.5 ${
                        col.align === "right"
                          ? "text-right"
                          : col.align === "center"
                          ? "text-center"
                          : "text-left"
                      }`}
                    >
                      {col.render(row, rowIndex)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Info & Pagination */}
      <div className="px-6 py-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <span>
          Showing {start} to {end} of {pagination.total} entries
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={pagination.page <= 1 || loading}
            onClick={() => onPageChange(pagination.page - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Previous
          </button>
          <span className="px-2 font-medium text-slate-700">
            {pagination.page} / {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={pagination.page >= pagination.totalPages || loading}
            onClick={() => onPageChange(pagination.page + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboardClient({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [selectedContactIds, setSelectedContactIds] = useState<number[]>([]);
  const [deletingMultiple, setDeletingMultiple] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [stats, setStats] = useState({ totalContacts: 0, unreadContacts: 0 });
  const [recentLogs, setRecentLogs] = useState<LogRow[]>([]);

  // Server-side Logs state
  const [allLogs, setAllLogs] = useState<LogRow[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsSearch, setLogsSearch] = useState("");
  const [logsSortBy, setLogsSortBy] = useState("created_at");
  const [logsSortDir, setLogsSortDir] = useState<SortDir>("desc");
  const [logsPagination, setLogsPagination] = useState<PaginationMeta>(DEFAULT_PAGINATION);
  const [hasNewLogs, setHasNewLogs] = useState(false);

  // Server-side Contacts state
  const [contacts, setContacts] = useState<ContactRow[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsSearch, setContactsSearch] = useState("");
  const [contactFilter, setContactFilter] = useState<ContactFilter>("all");
  const [contactsSortBy, setContactsSortBy] = useState("created_at");
  const [contactsSortDir, setContactsSortDir] = useState<SortDir>("desc");
  const [contactsPagination, setContactsPagination] = useState<PaginationMeta>(DEFAULT_PAGINATION);

  const [selectedContact, setSelectedContact] = useState<ContactRow | null>(
    null
  );

  // Reply email state inside modal
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [replyNotice, setReplyNotice] = useState<string | null>(null);

  const contactsAbortRef = useRef<AbortController | null>(null);
  const logsAbortRef = useRef<AbortController | null>(null);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setSidebarCollapsed((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  };

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/admin/login");
      return false;
    }
    if (!res.ok) return null;
    const data = await res.json();
    setStats(data.stats ?? { totalContacts: 0, unreadContacts: 0 });
    setRecentLogs(data.recentLogs ?? []);
    return true;
  }, [router]);

  const loadContacts = useCallback(
    async (opts?: {
      page?: number;
      pageSize?: number;
      search?: string;
      status?: ContactFilter;
      sortBy?: string;
      sortDir?: SortDir;
    }) => {
      const page = opts?.page ?? contactsPagination.page;
      const pageSize = opts?.pageSize ?? contactsPagination.pageSize;
      const search = opts?.search ?? contactsSearch;
      const status = opts?.status ?? contactFilter;
      const sortBy = opts?.sortBy ?? contactsSortBy;
      const sortDir = opts?.sortDir ?? contactsSortDir;

      contactsAbortRef.current?.abort();
      const controller = new AbortController();
      contactsAbortRef.current = controller;

      setContactsLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(page),
          pageSize: String(pageSize),
          search: search.trim(),
          status,
          sortBy,
          sortDir,
        });
        const res = await fetch(`/api/admin/contacts?${params.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (res.status === 401) {
          router.replace("/admin/login");
          return false;
        }
        if (!res.ok) return null;
        const data = await res.json();
        const nextContacts: ContactRow[] = data.contacts ?? [];
        setContacts(nextContacts);
        setContactsPagination(data.pagination ?? DEFAULT_PAGINATION);
        setSelectedContactIds((prev) =>
          prev.filter((id) => nextContacts.some((item) => item.id === id))
        );
        setSelectedContact((prev) =>
          prev ? nextContacts.find((item) => item.id === prev.id) ?? null : null
        );
        return true;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return true;
        }
        return null;
      } finally {
        if (contactsAbortRef.current === controller) {
          setContactsLoading(false);
        }
      }
    },
    [
      contactFilter,
      contactsPagination.page,
      contactsPagination.pageSize,
      contactsSearch,
      contactsSortBy,
      contactsSortDir,
      router,
    ]
  );

  const loadLogs = useCallback(
    async (opts?: {
      page?: number;
      pageSize?: number;
      search?: string;
      sortBy?: string;
      sortDir?: SortDir;
    }) => {
      const page = opts?.page ?? logsPagination.page;
      const pageSize = opts?.pageSize ?? logsPagination.pageSize;
      const search = opts?.search ?? logsSearch;
      const sortBy = opts?.sortBy ?? logsSortBy;
      const sortDir = opts?.sortDir ?? logsSortDir;

      logsAbortRef.current?.abort();
      const controller = new AbortController();
      logsAbortRef.current = controller;

      setLogsLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(page),
          pageSize: String(pageSize),
          search: search.trim(),
          sortBy,
          sortDir,
        });
        const res = await fetch(`/api/admin/logs?${params.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (res.status === 401) {
          router.replace("/admin/login");
          return false;
        }
        if (!res.ok) return null;
        const data = await res.json();
        setAllLogs(data.logs ?? []);
        setLogsPagination(data.pagination ?? DEFAULT_PAGINATION);
        return true;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return true;
        }
        return null;
      } finally {
        if (logsAbortRef.current === controller) {
          setLogsLoading(false);
        }
      }
    },
    [
      logsPagination.page,
      logsPagination.pageSize,
      logsSearch,
      logsSortBy,
      logsSortDir,
      router,
    ]
  );

  const loadAll = useCallback(
    async (isManualRefresh = false) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const [ov, c, l] = await Promise.all([
          loadOverview(),
          loadContacts(),
          loadLogs(),
        ]);

        if (ov === false || c === false || l === false) return;

        const errors: string[] = [];
        if (ov === null) errors.push("overview");
        if (c === null) errors.push("contacts");
        if (l === null) errors.push("logs");

        if (errors.length > 0) {
          await notify.error(`Gagal memuat: ${errors.join(", ")}.`);
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [loadContacts, loadLogs, loadOverview]
  );

  useEffect(() => {
    loadAll(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loading) return;

    let prevTotal = stats.totalContacts;
    let prevUnread = stats.unreadContacts;

    const timer = setInterval(async () => {
      if (document.visibilityState !== "visible") return;

      let importedCount = 0;
      try {
        const syncRes = await fetch("/api/admin/gmail/sync", {
          method: "POST",
          cache: "no-store",
        });
        if (syncRes.ok) {
          const syncData = await syncRes.json();
          importedCount = Number(syncData?.imported ?? 0);
        }
      } catch {
        // Biarkan polling overview tetap berjalan
      }

      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (!res.ok) return;

      const data = await res.json();
      const nextTotal = Number(data?.stats?.totalContacts ?? 0);
      const nextUnread = Number(data?.stats?.unreadContacts ?? 0);

      setStats({ totalContacts: nextTotal, unreadContacts: nextUnread });
      setRecentLogs(data?.recentLogs ?? []);

      if (importedCount > 0 || nextTotal > prevTotal || nextUnread > prevUnread) {
        setHasNewLogs(true);
        await Promise.all([loadContacts(), loadLogs()]);
        await notify.success(
          importedCount > 0
            ? `${importedCount} balasan email baru masuk ke Contact.`
            : "Ada pesan atau pembaruan baru di Contact."
        );
      }

      prevTotal = nextTotal;
      prevUnread = nextUnread;
    }, 30000);

    return () => clearInterval(timer);
  }, [loading, stats.totalContacts, stats.unreadContacts, loadContacts, loadLogs]);

  useEffect(() => {
    if (selectedContact) {
      setReplySubject(
        selectedContact.subject.toLowerCase().startsWith("re:")
          ? selectedContact.subject
          : `Re: ${selectedContact.subject}`
      );
      setReplyMessage("");
      setReplyNotice(null);
    } else {
      setReplySubject("");
      setReplyMessage("");
      setReplyNotice(null);
    }
  }, [selectedContact]);

  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      setContactsPagination((p) => ({ ...p, page: 1 }));
      void loadContacts({ page: 1, search: contactsSearch });
    }, 280);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactsSearch, contactFilter, contactsSortBy, contactsSortDir]);

  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      setLogsPagination((p) => ({ ...p, page: 1 }));
      void loadLogs({ page: 1, search: logsSearch });
    }, 280);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logsSearch, logsSortBy, logsSortDir]);

  const handleContactsSort = (column: string) => {
    if (contactsSortBy === column) {
      setContactsSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setContactsSortBy(column);
      setContactsSortDir("asc");
    }
  };

  const handleLogsSort = (column: string) => {
    if (logsSortBy === column) {
      setLogsSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setLogsSortBy(column);
      setLogsSortDir("asc");
    }
  };

  const toggleSelectContact = (id: number) => {
    setSelectedContactIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleSelected =
    contacts.length > 0 &&
    contacts.every((row) => selectedContactIds.includes(row.id));

  const toggleSelectAllVisible = () => {
    if (allVisibleSelected) {
      const visibleIds = new Set(contacts.map((row) => row.id));
      setSelectedContactIds((prev) => prev.filter((id) => !visibleIds.has(id)));
      return;
    }
    setSelectedContactIds((prev) =>
      Array.from(new Set([...prev, ...contacts.map((row) => row.id)]))
    );
  };

  const toggleStatus = async (row: ContactRow) => {
    const nextStatus = row.status === "unread" ? "read" : "unread";
    setBusyId(row.id);
    try {
      const res = await fetch(`/api/admin/contacts/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        await notify.error("Gagal mengubah status pesan.");
        return;
      }
      await notify.success(`Pesan #${row.id} ditandai ${nextStatus}.`);
      await Promise.all([loadOverview(), loadContacts(), loadLogs()]);
    } finally {
      setBusyId(null);
    }
  };

  const deleteContact = async (id: number) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        await notify.error("Gagal menghapus pesan.");
        return;
      }
      await notify.success(`Pesan #${id} dihapus.`);
      setSelectedContactIds((prev) => prev.filter((item) => item !== id));
      if (selectedContact?.id === id) setSelectedContact(null);
      await Promise.all([loadOverview(), loadContacts(), loadLogs()]);
    } finally {
      setBusyId(null);
    }
  };

  const deleteSelectedContacts = async () => {
    if (selectedContactIds.length === 0 || deletingMultiple) return;

    const idsToDelete = [...selectedContactIds];
    setDeletingMultiple(true);
    try {
      const results = await Promise.all(
        idsToDelete.map(async (id) => {
          const res = await fetch(`/api/admin/contacts/${id}`, {
            method: "DELETE",
          });
          return { id, ok: res.ok };
        })
      );

      const deletedIds = results.filter((r) => r.ok).map((r) => r.id);
      const failedCount = results.length - deletedIds.length;

      if (deletedIds.length > 0) {
        setSelectedContactIds((prev) =>
          prev.filter((id) => !deletedIds.includes(id))
        );
        if (selectedContact && deletedIds.includes(selectedContact.id)) {
          setSelectedContact(null);
        }
        await notify.success(`${deletedIds.length} pesan berhasil dihapus.`);
      }

      if (failedCount > 0) {
        await notify.error(`${failedCount} pesan gagal dihapus.`);
      }

      await Promise.all([loadOverview(), loadContacts(), loadLogs()]);
    } finally {
      setDeletingMultiple(false);
    }
  };

  const sendReply = async (contact: ContactRow) => {
    if (sendingReply) return;
    const trimmedSubject = replySubject.trim();
    const trimmedMessage = replyMessage.trim();

    if (!trimmedSubject || !trimmedMessage) {
      await notify.error("Subjek dan pesan balasan wajib diisi.");
      return;
    }

    setSendingReply(true);
    try {
      const res = await fetch(`/api/admin/contacts/${contact.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        await notify.error(data.error || "Gagal mengirim balasan email.");
        return;
      }

      const sentAt = new Date().toLocaleTimeString("id-ID");
      const sentText = `Balasan terkirim ke ${contact.email} (${sentAt})`;
      setReplyNotice(sentText);
      setHasNewLogs(true);
      await notify.success(sentText);
      setReplyMessage("");
      await Promise.all([loadOverview(), loadContacts(), loadLogs()]);
    } finally {
      setSendingReply(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      await notify.success("Anda telah logout.");
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems: {
    id: TabKey;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    dot?: boolean;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "logs", label: "Log Activity", icon: Activity, dot: hasNewLogs },
    {
      id: "contacts",
      label: "Contact",
      icon: Mail,
      badge: stats.unreadContacts > 0 ? stats.unreadContacts : undefined,
    },
  ];

  const logColumns: DataTableColumn<LogRow>[] = [
    {
      key: "id",
      label: "No.",
      sortKey: "id",
      align: "center",
      render: (_log, rowIndex) => {
        const no =
          (logsPagination.page - 1) * logsPagination.pageSize + rowIndex + 1;
        return (
          <span className="inline-block font-mono text-xs text-slate-500">
            {no}
          </span>
        );
      },
    },
    {
      key: "actor",
      label: "Email",
      sortKey: "actor_email",
      render: (log) => (
        <span className="font-medium text-slate-900">{log.actor_email}</span>
      ),
    },
    {
      key: "action",
      label: "Aksi",
      sortKey: "action",
      render: (log) => (
        <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-700">
          {log.action}
        </span>
      ),
    },
    {
      key: "details",
      label: "Detail",
      sortKey: "details",
      render: (log) => <span className="text-slate-600">{log.details}</span>,
    },
    {
      key: "continents",
      label: "Benua",
      sortKey: "continents",
      render: (log) => (
        <span className="font-medium text-slate-900">{log.continents}</span>
      ),
    },
    {
      key: "country",
      label: "Negara",
      sortKey: "country",
      render: (log) => (
        <span className="font-medium text-slate-900">{log.country}</span>
      ),
    },
    {
      key: "created_at",
      label: "Waktu",
      sortKey: "created_at",
      render: (log) => (
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {new Date(log.created_at).toLocaleString("id-ID")}
        </span>
      ),
    },
  ];

  const contactColumns: DataTableColumn<ContactRow>[] = [
    {
      key: "select",
      label: (
        <input
          type="checkbox"
          checked={allVisibleSelected}
          onChange={toggleSelectAllVisible}
          aria-label="Pilih semua contact di halaman ini"
          className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 cursor-pointer"
        />
      ) as unknown as string,
      align: "center",
      render: (c) => (
        <div onClick={(e) => e.stopPropagation()} className="flex justify-center">
          <input
            type="checkbox"
            checked={selectedContactIds.includes(c.id)}
            onChange={() => toggleSelectContact(c.id)}
            aria-label={`Pilih pesan #${c.id}`}
            className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 cursor-pointer"
          />
        </div>
      ),
    },
    {
      key: "id",
      label: "No.",
      align: "center",
      sortKey: "id",
      render: (_c, rowIndex) => {
        const no =
          (contactsPagination.page - 1) * contactsPagination.pageSize +
          rowIndex +
          1;
        return <span className="font-mono text-xs text-slate-500">{no}</span>;
      },
    },
    {
      key: "name",
      label: "Nama",
      sortKey: "name",
      render: (c) => (
        <div>
          <p className="font-semibold text-slate-900">{c.name}</p>
        </div>
      ),
    },
    {
      key: "email",
      label: "Email",
      sortKey: "email",
      render: (c) => (
        <div>
          <p className="text-xs text-slate-500">{c.email}</p>
        </div>
      ),
    },
    {
      key: "subject",
      label: "Subjek",
      sortKey: "subject",
      render: (c) => (
        <span className="text-slate-800">
          <span className="inline-block text-[10px] font-mono uppercase bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded mr-1.5">
            {c.inquiry_type}
          </span>
          {c.subject}
        </span>
      ),
    },
    {
      key: "created_at",
      label: "Waktu",
      sortKey: "created_at",
      render: (c) => (
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {new Date(c.created_at).toLocaleString("id-ID")}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortKey: "status",
      render: (c) => (
        <span
          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
            c.status === "unread"
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {c.status}
        </span>
      ),
    },
    {
      key: "action",
      label: "Action",
      align: "right",
      render: (c) => {
        const isBusy = busyId === c.id || deletingMultiple;
        return (
          <div
            onClick={(e) => e.stopPropagation()}
            className="whitespace-nowrap space-x-1.5"
          >
            <button
              type="button"
              disabled={isBusy}
              onClick={() => toggleStatus(c)}
              title="Tandai dibaca / belum dibaca"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {c.status === "unread" ? "Baca" : "Unread"}
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => deleteContact(c.id)}
              title="Hapus"
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 text-rose-700 px-2.5 py-1.5 text-xs hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      },
    },
  ];

  const viewKey = loading ? "skeleton" : tab;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col lg:flex-row">
      {/* Mobile Backdrop Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-[1px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 lg:sticky lg:top-0 lg:h-screen transition-[width,padding,transform] duration-200 ease-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${sidebarCollapsed ? "lg:w-20 p-3 lg:p-3.5" : "lg:w-64 p-5"}`}
      >
        <div>
          <div
            className={`mb-6 flex items-center gap-2 ${
              sidebarCollapsed ? "lg:justify-center" : "justify-between"
            }`}
          >
            <div className={`min-w-0 ${sidebarCollapsed ? "lg:hidden" : ""}`}>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Admin Panel
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate mt-1">
                {"Administrator"}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                title="Live"
                className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10px] font-medium text-emerald-700 ${
                  sidebarCollapsed ? "lg:px-2 lg:py-1.5" : "px-2 py-0.5"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className={sidebarCollapsed ? "lg:hidden" : ""}>Live</span>
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu"
                className="lg:hidden p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarCollapsed ? item.label : undefined}
                  onClick={() => {
                    setTab(item.id);
                    if (item.id === "logs") setHasNewLogs(false);
                    setSidebarOpen(false);
                  }}
                  className={`relative w-full flex items-center rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    sidebarCollapsed
                      ? "lg:justify-center lg:px-0 px-3.5 py-2.5"
                      : "justify-between gap-2.5 px-3.5 py-2.5"
                  } ${
                    active
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="adminSidebarActive"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-slate-100 border border-slate-200/80"
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center ${
                      sidebarCollapsed
                        ? "lg:justify-center gap-2.5 lg:gap-0"
                        : "gap-2.5"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className={sidebarCollapsed ? "lg:hidden" : ""}>
                      {item.label}
                    </span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`relative z-10 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold ${
                        sidebarCollapsed
                          ? "lg:absolute lg:-top-1 lg:-right-1 lg:min-w-4 lg:h-4 lg:px-1 lg:text-[10px]"
                          : ""
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.badge === undefined && item.dot && (
                    <span
                      aria-label="Log baru"
                      className="relative z-10 w-2 h-2 rounded-full bg-sky-500 shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </motion.aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleToggleSidebar}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarCollapsed ? false : sidebarOpen || true}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <AlignJustify className="w-4 h-4 stroke-[2.2]" />
            </motion.button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => loadAll(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-60 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 px-3.5 py-2 text-xs font-medium text-rose-700 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{loggingOut ? "Logging out..." : "Logout"}</span>
            </motion.button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 max-w-6xl w-full mx-auto">
          <AnimatePresence mode="wait">
            {viewKey === "skeleton" ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
                <div className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
                <div className="sm:col-span-2 h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" />
              </motion.div>
            ) : viewKey === "dashboard" ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Total Pesan Masuk
                    </p>
                    <p className="text-3xl font-bold mt-2">
                      {stats.totalContacts}
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Pesan Belum Dibaca
                    </p>
                    <p className="text-3xl font-bold mt-2 text-amber-600">
                      {stats.unreadContacts}
                    </p>
                  </motion.div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-sm font-semibold">Aktivitas Terbaru</h2>
                    <button
                      type="button"
                      onClick={() => {
                        setTab("logs");
                        setHasNewLogs(false);
                      }}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      Lihat semua →
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {recentLogs.length === 0 ? (
                      <div className="px-6 py-8 text-center text-sm text-slate-400">
                        Belum ada aktivitas tercatat.
                      </div>
                    ) : (
                      recentLogs.map((log) => (
                        <div
                          key={log.id}
                          className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm hover:bg-slate-50/70 transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded mr-2">
                              {log.action}
                            </span>
                            <span className="text-slate-700">
                              {log.details}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400 shrink-0">
                            {new Date(log.created_at).toLocaleString("id-ID")}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            ) : viewKey === "logs" ? (
              <motion.div
                key="logs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServerDataTable
                  title="Data Log Activity"
                  columns={logColumns}
                  rows={allLogs}
                  loading={logsLoading}
                  emptyText="Belum ada log aktivitas."
                  search={logsSearch}
                  onSearchChange={setLogsSearch}
                  pagination={logsPagination}
                  onPageSizeChange={(size) => {
                    setLogsPagination((p) => ({
                      ...p,
                      page: 1,
                      pageSize: size,
                    }));
                    void loadLogs({ page: 1, pageSize: size, search: logsSearch });
                  }}
                  onPageChange={(page) => {
                    setLogsPagination((p) => ({ ...p, page }));
                    void loadLogs({ page, search: logsSearch });
                  }}
                  sortBy={logsSortBy}
                  sortDir={logsSortDir}
                  onSort={handleLogsSort}
                />
              </motion.div>
            ) : (
              <motion.div
                key="contacts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServerDataTable
                  title="Data Contact"
                  columns={contactColumns}
                  rows={contacts}
                  loading={contactsLoading}
                  emptyText="Tidak ada pesan yang cocok."
                  search={contactsSearch}
                  onSearchChange={setContactsSearch}
                  pagination={contactsPagination}
                  onPageSizeChange={(size) => {
                    setContactsPagination((p) => ({
                      ...p,
                      page: 1,
                      pageSize: size,
                    }));
                    void loadContacts({
                      page: 1,
                      pageSize: size,
                      search: contactsSearch,
                    });
                  }}
                  onPageChange={(page) => {
                    setContactsPagination((p) => ({ ...p, page }));
                    void loadContacts({ page, search: contactsSearch });
                  }}
                  sortBy={contactsSortBy}
                  sortDir={contactsSortDir}
                  onSort={handleContactsSort}
                  onRowClick={(c) => setSelectedContact(c)}
                  toolbarExtra={
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedContactIds.length > 0 && (
                        <button
                          type="button"
                          disabled={deletingMultiple}
                          onClick={deleteSelectedContacts}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>
                            {deletingMultiple
                              ? "Menghapus..."
                              : `Hapus Terpilih (${selectedContactIds.length})`}
                          </span>
                        </button>
                      )}
                      <div className="inline-flex rounded-xl bg-slate-100 p-1">
                        {(
                          [
                            { id: "all", label: "Semua" },
                            { id: "unread", label: "Unread" },
                            { id: "read", label: "Read" },
                          ] as { id: ContactFilter; label: string }[]
                        ).map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setContactFilter(f.id)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                              contactFilter === f.id
                                ? "bg-white text-slate-900 shadow-2xs"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Modal Detail Pesan */}
      <AnimatePresence>
        {selectedContact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedContact(null)}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase text-slate-400">
                    Pesan #{selectedContact.id} · {selectedContact.inquiry_type}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedContact.subject}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedContact(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-sm max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-400 mb-0.5">Pengirim</p>
                    <p className="font-semibold text-slate-900">
                      {selectedContact.name}
                    </p>
                    <p>{selectedContact.email}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 space-y-1">
                    {selectedContact.company && (
                      <p className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {selectedContact.company}
                      </p>
                    )}
                    {selectedContact.budget && (
                      <p className="flex items-center gap-1.5">
                        <Wallet className="w-3.5 h-3.5 text-slate-400" />
                        {selectedContact.budget}
                      </p>
                    )}
                    {selectedContact.timeline && (
                      <p className="flex items-center gap-1.5">
                        <CalendarClock className="w-3.5 h-3.5 text-slate-400" />
                        {selectedContact.timeline}
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 p-4 text-slate-700 whitespace-pre-wrap leading-relaxed">
                  {selectedContact.message}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendReply(selectedContact);
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                >
                  <p className="text-xs font-semibold text-slate-700">
                    Balas ke{" "}
                    <span className="font-mono text-slate-900">
                      {selectedContact.email}
                    </span>
                  </p>

                  {replyNotice && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                      {replyNotice}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Subjek Balasan
                    </label>
                    <input
                      type="text"
                      required
                      value={replySubject}
                      onChange={(e) => setReplySubject(e.target.value)}
                      placeholder="Re: ..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Pesan Balasan
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder={`Tulis balasan untuk ${selectedContact.name}...`}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-slate-500 resize-y"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={sendingReply}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 px-4 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {sendingReply ? "Mengirim..." : "Kirim Balasan"}
                      </span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => toggleStatus(selectedContact)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 px-3.5 py-2 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedContact.status === "unread"
                    ? "Tandai Dibaca"
                    : "Tandai Unread"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteContact(selectedContact.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 text-xs font-medium text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}