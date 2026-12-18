import { useEffect, useState } from "react";
import { Search, RefreshCw, ShieldCheck, Trash2, Users, MessageSquare } from "lucide-react";
import { adminService } from "../../services/admin/admin.service.js";
import styles from "./AdminManagement.module.css";

const PAGE_SIZE = 20;

export default function AdminManagement() {
  const [tab, setTab] = useState("users");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState({ hasNextPage: false, hasPreviousPage: false, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    const request = tab === "users"
      ? adminService.listUsers({ page, limit: PAGE_SIZE, search })
      : adminService.listQuestions({ page, limit: PAGE_SIZE, search });
    request.then((result) => {
      if (ignore) return;
      setData(tab === "users" ? result.users : result.questions);
      setMeta(result);
      setError("");
    }).catch((err) => {
      if (!ignore) { setError(err.message); setData([]); }
    }).finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [tab, page, search, refreshKey]);

  function changeTab(next) {
    setTab(next); setPage(1); setError(""); setNotice("");
  }

  async function changeRole(user) {
    const nextRole = user.role === "admin" ? "user" : "admin";
    if (!window.confirm("Change " + user.firstName + " " + user.lastName + " to " + nextRole + "?")) return;
    setBusyId(user.id); setError(""); setNotice("");
    try {
      await adminService.updateUserRole(user.id, nextRole);
      setData((items) => items.map((item) => item.id === user.id ? { ...item, role: nextRole } : item));
      setNotice(user.firstName + " is now " + (nextRole === "admin" ? "an admin" : "a learner") + ".");
    } catch (err) { setError(err.message); }
    finally { setBusyId(null); }
  }

  async function changeStatus(user) {
    const isActive = !user.isActive;
    const action = isActive ? "reactivate" : "deactivate";
    if (!window.confirm("Are you sure you want to " + action + " " + user.firstName + " " + user.lastName + "'s account?")) return;
    setBusyId(user.id); setError(""); setNotice("");
    try {
      await adminService.updateUserStatus(user.id, isActive);
      setData((items) => items.map((item) => item.id === user.id ? { ...item, isActive } : item));
      setNotice("Account " + (isActive ? "reactivated." : "deactivated."));
    } catch (err) { setError(err.message); }
    finally { setBusyId(null); }
  }

  async function removeQuestion(question) {
    if (!window.confirm("Permanently delete “" + question.title + "” and its answers?")) return;
    setBusyId(question.questionHash); setError(""); setNotice("");
    try {
      await adminService.deleteQuestion(question.questionHash);
      setData((items) => items.filter((item) => item.questionHash !== question.questionHash));
      setMeta((current) => ({ ...current, total: Math.max(0, current.total - 1) }));
      setNotice("Question and its answers were deleted.");
    } catch (err) { setError(err.message); }
    finally { setBusyId(null); }
  }

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Administration</p>
          <h1 className={styles.title}>Forum management</h1>
          <p className={styles.description}>Manage member roles and review questions across the forum.</p>
        </div>
        <button className={styles.refresh} type="button" onClick={() => setRefreshKey((v) => v + 1)} disabled={loading} aria-label="Refresh list"><RefreshCw size={16} /></button>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          <button type="button" className={tab === "users" ? styles.activeTab : ""} onClick={() => changeTab("users")}><Users size={16}/> Users</button>
          <button type="button" className={tab === "questions" ? styles.activeTab : ""} onClick={() => changeTab("questions")}><MessageSquare size={16}/> Questions</button>
        </div>
        <label className={styles.search}>
          <Search size={16}/>
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder={tab === "users" ? "Search name or email" : "Search title, content, or author"} />
        </label>
      </div>

      {notice && <p className={styles.notice} role="status">{notice}</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {loading ? <p className={styles.state}>Loading {tab}…</p> : data.length === 0 ? <p className={styles.state}>No {tab} found.</p> : (
        <div className={styles.list}>
          {tab === "users" ? data.map((user) => (
            <article className={styles.item} key={user.id}>
              <div className={styles.itemMain}>
                <div className={styles.avatar}>{user.firstName?.[0]}{user.lastName?.[0]}</div>
                <div className={styles.itemCopy}>
                  <strong>{user.firstName} {user.lastName}</strong>
                  <span>{user.email}</span>
                  <small>{user.questionCount} questions · {user.answerCount} answers · Joined {new Date(user.createdAt).toLocaleDateString()}</small>
                </div>
              </div>
              <div className={styles.itemActions}>
                <span className={user.role === "admin" ? styles.adminRole : styles.userRole}>{user.role}</span>
                <span className={user.isActive ? styles.activeStatus : styles.disabledStatus}>{user.isActive ? "Active" : "Deactivated"}</span>
                <button type="button" onClick={() => changeRole(user)} disabled={busyId === user.id || !user.isActive}>{busyId === user.id ? "Saving…" : user.role === "admin" ? "Make learner" : <><ShieldCheck size={15}/> Promote to admin</>}</button>
                <button type="button" className={styles.statusButton} onClick={() => changeStatus(user)} disabled={busyId === user.id}>{user.isActive ? "Deactivate" : "Reactivate"}</button>
              </div>
            </article>
          )) : data.map((question) => (
            <article className={styles.item} key={question.questionHash}>
              <div className={styles.itemCopy}>
                <strong>{question.title}</strong>
                <span>{question.content}</span>
                <small>By {question.authorName} ({question.authorEmail}) · {question.answerCount} answers · {new Date(question.createdAt).toLocaleDateString()}</small>
              </div>
              <div className={styles.itemActions}>
                <button className={styles.dangerButton} type="button" onClick={() => removeQuestion(question)} disabled={busyId === question.questionHash}><Trash2 size={15}/> {busyId === question.questionHash ? "Deleting…" : "Delete"}</button>
              </div>
            </article>
          ))}
        </div>
      )}

      <footer className={styles.pagination}>
        <span>{meta.total} total {tab}</span>
        <div>
          <button type="button" disabled={!meta.hasPreviousPage || loading} onClick={() => setPage((v) => v - 1)}>Previous</button>
          <span>Page {page}</span>
          <button type="button" disabled={!meta.hasNextPage || loading} onClick={() => setPage((v) => v + 1)}>Next</button>
        </div>
      </footer>
    </section>
  );
}
