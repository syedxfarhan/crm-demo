"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, UserPlus } from "lucide-react";

import { EmptyState } from "@/components/crm/empty-state";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { crmUsers } from "@/data/crm";
import type { CrmUserRole, CrmUserStatus } from "@/types/crm";

const roles: CrmUserRole[] = ["Super Admin", "Admin", "Agent", "Finance"];
const states: CrmUserStatus[] = ["Active", "Invited", "Suspended"];
const permissions = ["Leads", "Properties", "Deals", "Broadcasts", "Services", "Reports", "Settings", "Users"];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<CrmUserRole>("Agent");
  const [userRoles, setUserRoles] = useState<Record<string, CrmUserRole>>(Object.fromEntries(crmUsers.map((user) => [user.id, user.role])));
  const [userStates, setUserStates] = useState<Record<string, CrmUserStatus>>(Object.fromEntries(crmUsers.map((user) => [user.id, user.status])));
  const [localPermissions, setLocalPermissions] = useState<Record<string, string[]>>(Object.fromEntries(crmUsers.map((user) => [user.id, user.permissions])));

  const filtered = useMemo(() => crmUsers.filter((user) => {
    const text = `${user.name} ${user.email} ${user.team}`.toLowerCase();
    return text.includes(search.toLowerCase());
  }), [search]);

  function togglePermission(userId: string, permission: string) {
    setLocalPermissions((current) => {
      const selected = current[userId] ?? [];
      return {
        ...current,
        [userId]: selected.includes(permission) ? selected.filter((item) => item !== permission) : [...selected, permission],
      };
    });
  }

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <ModuleHeader
        eyebrow="Administration"
        title="User & Role Management"
        description="Invite teammates, assign roles, manage activation state, and tune permissions with local-state controls."
      >
        <Button variant="secondary"><ShieldCheck className="h-4 w-4" /> Audit Roles</Button>
        <Button><UserPlus className="h-4 w-4" /> Invite User</Button>
      </ModuleHeader>

      <Card>
        <CardContent className="grid gap-3 p-4 lg:grid-cols-[1fr_180px_auto] lg:items-end">
          <label className="grid gap-2 text-sm font-semibold">
            Invite email
            <input value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} placeholder="teammate@interspace.example" className="h-11 rounded-full border border-[#E2E8F0] px-4 outline-none" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Role
            <select value={inviteRole} onChange={(event) => setInviteRole(event.target.value as CrmUserRole)} className="h-11 rounded-full border border-[#E2E8F0] px-4">
              {roles.map((role) => <option key={role}>{role}</option>)}
            </select>
          </label>
          <Button disabled={!inviteEmail}>Send Invite</Button>
        </CardContent>
      </Card>

      <label className="grid gap-2 text-sm font-semibold">
        Search users
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, email, or team"
          className="h-11 max-w-xl rounded-full border border-[#E2E8F0] px-4 outline-none"
        />
      </label>

      {filtered.length === 0 ? (
        <EmptyState icon={UserPlus} title="No users found" description="Try another search term or invite a new teammate." actionLabel="Clear search" onAction={() => setSearch("")} />
      ) : (
        <div className="grid gap-4">
          {filtered.map((user, index) => (
            <motion.div key={user.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
              <Card>
                <CardContent className="grid gap-5 p-5 xl:grid-cols-[1fr_180px_180px_1.4fr] xl:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-[#0F172A]">{user.name}</p>
                      <Badge tone="blue">{userRoles[user.id] ?? user.role}</Badge>
                      <StatusBadge value={userStates[user.id] ?? user.status} />
                    </div>
                    <p className="mt-1 text-sm text-[#64748B]">{user.email}</p>
                    <p className="mt-2 text-xs font-semibold text-[#64748B]">{user.team} / {user.lastActive}</p>
                  </div>
                  <label className="grid gap-2 text-sm font-semibold">
                    Role
                    <select value={userRoles[user.id] ?? user.role} onChange={(event) => setUserRoles((current) => ({ ...current, [user.id]: event.target.value as CrmUserRole }))} className="h-11 rounded-full border border-[#E2E8F0] px-4">
                      {roles.map((role) => <option key={role}>{role}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-semibold">
                    Account state
                    <select value={userStates[user.id] ?? user.status} onChange={(event) => setUserStates((current) => ({ ...current, [user.id]: event.target.value as CrmUserStatus }))} className="h-11 rounded-full border border-[#E2E8F0] px-4">
                      {states.map((state) => <option key={state}>{state}</option>)}
                    </select>
                  </label>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">Permissions</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {permissions.map((permission) => {
                        const active = (localPermissions[user.id] ?? []).includes(permission);
                        return (
                          <button key={permission} type="button" onClick={() => togglePermission(user.id, permission)} className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold transition hover:border-[#2563EB]">
                            <Badge tone={active ? "blue" : "slate"}>{permission}</Badge>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
