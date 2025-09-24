import React, { useEffect, useState, useMemo } from "react";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/usersApi";
import UserTable from "./UserTable";
import UserForm from "./UserForm";
import FilterModal from "./FilterModal";
import Pagination from "./Pagination";
import "../styles/styles.css";

export default function UserManagementDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const [nextLocalId, setNextLocalId] = useState(1000);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      const mapped = data.map((u) => {
        const names = (u.name || "").split(" ");
        return {
          id: u.id,
          firstName: names[0] || "",
          lastName: names.slice(1).join(" ") || "",
          email: u.email || "",
          department: u.company?.name || "General",
        };
      });
      setUsers(mapped);

      // 🔥 Set nextLocalId based on max existing ID
      const maxId = mapped.reduce((max, u) => (u.id > max ? u.id : max), 0);
      setNextLocalId(maxId + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Filter + Search
  const filtered = useMemo(() => {
    return users.filter((u) => {
      const q = searchQuery.toLowerCase();
      if (
        q &&
        !`${u.firstName} ${u.lastName} ${u.email} ${u.department}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (
        filters.firstName &&
        !u.firstName.toLowerCase().includes(filters.firstName.toLowerCase())
      )
        return false;
      if (
        filters.lastName &&
        !u.lastName.toLowerCase().includes(filters.lastName.toLowerCase())
      )
        return false;
      if (
        filters.email &&
        !u.email.toLowerCase().includes(filters.email.toLowerCase())
      )
        return false;
      if (
        filters.department &&
        !u.department.toLowerCase().includes(filters.department.toLowerCase())
      )
        return false;
      return true;
    });
  }, [users, searchQuery, filters]);

  const total = filtered.length;
  const pageCount = Math.ceil(total / limit);
  const paged = useMemo(() => {
    const start = (page - 1) * limit;
    return filtered.slice(start, start + limit);
  }, [filtered, page, limit]);

  async function handleSave(user) {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, user);
        setUsers((prev) =>
          prev.map((u) => (u.id === editingUser.id ? { ...u, ...user } : u))
        );
      } else {
        await createUser(user);
        const id = nextLocalId;
        setNextLocalId(id + 1); // increment sequentially
        setUsers((prev) => [{ id, ...user }, ...prev]);
      }
      setFormOpen(false);
      setEditingUser(null);
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(user) {
    if (!window.confirm(`Delete ${user.firstName} ${user.lastName}?`)) return;
    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>User Management Dashboard</h1>
        <div>
          <button
            style={{ marginRight: "2px" }}
            onClick={() => setFormOpen(true)}
          >
            Add User
          </button>
          <button onClick={() => setFilterOpen(true)}>Filters</button>
        </div>
      </header>

      <div className="toolbar">
        <input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <UserTable
          users={paged}
          onEdit={(u) => {
            setEditingUser(u);
            setFormOpen(true);
          }}
          onDelete={handleDelete}
        />
      )}

      <Pagination page={page} pageCount={pageCount} setPage={setPage} />

      {formOpen && (
        <UserForm
          onSave={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditingUser(null);
          }}
          editingUser={editingUser}
        />
      )}
      {filterOpen && (
        <FilterModal
          filters={filters}
          setFilters={setFilters}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}
