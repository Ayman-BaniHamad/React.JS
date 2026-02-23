import React from "react";

export default function Sidebar({ collapsed, children }) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-inner">{children}</div>
    </aside>
  );
}