import React from "react";
import {
  Folder,
  Cpu,
  Book,
  Upload,
  Monitor,
  List,
  Zap,
  Briefcase,
  Play,
  Shield,
  Database,
  Key,
} from "lucide-react";
import "../styles.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      {/* SECTION 1 */}
      <p className="sectionTitle">MY PROJECTS</p>
      <SidebarItem icon={<Folder size={16} />} label="Agents" />
      <SidebarItem icon={<Cpu size={16} />} label="AI Models" />
      <SidebarItem icon={<Book size={16} />} label="Library" />

      {/* SECTION 2 */}
      <p className="sectionTitle">ORCHESTRATOR</p>
      <SidebarItem icon={<Upload size={16} />} label="Published" />
      <SidebarItem icon={<Monitor size={16} />} label="Machines" />
      <SidebarItem icon={<List size={16} />} label="Queues" />
      <SidebarItem icon={<Zap size={16} />} label="Triggers" />
      <SidebarItem icon={<Briefcase size={16} />} label="Jobs" />
      <SidebarItem icon={<Play size={16} />} label="Executions" />
      <SidebarItem icon={<Shield size={16} />} label="Vault" />
      <SidebarItem
        icon={<Database size={16} />}
        label="Knowledge Base"
        active
      />
      <SidebarItem icon={<Key size={16} />} label="Key Store" />

      {/* SECTION 3 */}
      <p className="sectionTitle">ADMIN</p>
      <SidebarItem label="Tenant" />
      <SidebarItem label="Integrations" />
    </div>
  );
};

const SidebarItem = ({ icon, label, active }) => {
  return (
    <div className={`sidebarItem ${active ? "active" : ""}`}>
      {icon}
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
