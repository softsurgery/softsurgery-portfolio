"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminPanel() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [displayText, setDisplayText] = useState("");
  const [systemStatus, setSystemStatus] = useState("ONLINE");

  const fullText = "Admin Control Panel v2.1.0";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 80);

    return () => clearInterval(timer);
  }, []);

  const users = [
    {
      id: 1,
      username: "admin",
      role: "SUPERUSER",
      status: "ACTIVE",
      lastLogin: "2024-01-15 14:32",
    },
    {
      id: 2,
      username: "developer",
      role: "ADMIN",
      status: "ACTIVE",
      lastLogin: "2024-01-15 12:15",
    },
    {
      id: 3,
      username: "guest",
      role: "USER",
      status: "INACTIVE",
      lastLogin: "2024-01-10 09:45",
    },
  ];

  const projects = [
    {
      id: 1,
      name: "Terminal Chat App",
      status: "DEPLOYED",
      uptime: "99.9%",
      users: 1247,
    },
    {
      id: 2,
      name: "Pixel Art Generator",
      status: "MAINTENANCE",
      uptime: "95.2%",
      users: 892,
    },
    {
      id: 3,
      name: "Code Matrix Visualizer",
      status: "BETA",
      uptime: "87.3%",
      users: 156,
    },
  ];

  const systemLogs = [
    {
      time: "14:32:15",
      level: "INFO",
      message: "User admin logged in successfully",
    },
    {
      time: "14:30:42",
      level: "WARN",
      message: "High memory usage detected on server-02",
    },
    {
      time: "14:28:33",
      level: "ERROR",
      message: "Database connection timeout on query #4521",
    },
    {
      time: "14:25:17",
      level: "INFO",
      message: "Backup process completed successfully",
    },
    { time: "14:22:08", level: "INFO", message: "System health check passed" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Terminal Header */}
      <header className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
              <div className="w-3 h-3 rounded-full bg-primary"></div>
            </div>
            <span className="text-muted-foreground">root@admin-panel:~#</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              System Status:
            </span>
            <span
              className={`text-sm font-bold ${
                systemStatus === "ONLINE" ? "text-primary" : "text-destructive"
              }`}
            >
              {systemStatus}
            </span>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 border-r border-border p-4 min-h-screen">
          <div className="space-y-2">
            {[
              { id: "dashboard", label: "./dashboard", icon: "◉" },
              { id: "users", label: "./users", icon: "👤" },
              { id: "projects", label: "./projects", icon: "📁" },
              { id: "logs", label: "./logs", icon: "📋" },
              { id: "settings", label: "./settings", icon: "⚙" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full text-left p-2 rounded transition-all hover:bg-accent hover:text-accent-foreground hover:glow-text ${
                  currentSection === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <span className="text-secondary mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {currentSection === "dashboard" && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-primary glow-text">
                  {displayText}
                  <span className="cursor-blink">|</span>
                </h1>
                <p className="text-muted-foreground">
                  &gt; Administrative Control Interface
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-card border-primary/20">
                  <h3 className="text-lg text-primary mb-4">
                    &gt; System Resources
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>CPU Usage:</span>
                      <span className="text-secondary">23%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Memory:</span>
                      <span className="text-secondary">4.2GB / 16GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Disk:</span>
                      <span className="text-secondary">156GB / 500GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Network:</span>
                      <span className="text-primary">STABLE</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card border-primary/20">
                  <h3 className="text-lg text-primary mb-4">
                    &gt; Active Sessions
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Users:</span>
                      <span className="text-primary">2,394</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Admin Sessions:</span>
                      <span className="text-secondary">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Guest Sessions:</span>
                      <span className="text-secondary">47</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Session:</span>
                      <span className="text-secondary">12m 34s</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card border-primary/20">
                  <h3 className="text-lg text-primary mb-4">
                    &gt; Security Status
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Firewall:</span>
                      <span className="text-primary">ACTIVE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SSL Cert:</span>
                      <span className="text-primary">VALID</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Failed Logins:</span>
                      <span className="text-secondary">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Scan:</span>
                      <span className="text-secondary">2h ago</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {currentSection === "users" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl text-primary">&gt; User Management</h2>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/80">
                  + Add User
                </Button>
              </div>
              <Card className="p-6 bg-card">
                <div className="space-y-4">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 bg-muted/20 rounded border border-border hover:border-primary/40 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-primary font-bold">
                            {user.username}
                          </span>
                          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                            {user.role}
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              user.status === "ACTIVE"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {user.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Last login: {user.lastLogin}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                        <Button size="sm" variant="destructive">
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {currentSection === "projects" && (
            <div className="space-y-6">
              <h2 className="text-2xl text-primary">&gt; Project Status</h2>
              <div className="grid gap-4">
                {projects.map((project) => (
                  <Card
                    key={project.id}
                    className="p-6 bg-card hover:bg-accent/10 transition-all hover:border-primary/40"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-lg text-primary">{project.name}</h3>
                        <div className="flex items-center gap-4 text-sm">
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              project.status === "DEPLOYED"
                                ? "bg-primary text-primary-foreground"
                                : project.status === "BETA"
                                ? "bg-secondary text-secondary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {project.status}
                          </span>
                          <span className="text-muted-foreground">
                            Uptime: {project.uptime}
                          </span>
                          <span className="text-muted-foreground">
                            Users: {project.users}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Monitor
                        </Button>
                        <Button
                          size="sm"
                          className="bg-primary text-primary-foreground hover:bg-primary/80"
                        >
                          Deploy
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {currentSection === "logs" && (
            <div className="space-y-6">
              <h2 className="text-2xl text-primary">&gt; System Logs</h2>
              <Card className="p-6 bg-card">
                <div className="space-y-2">
                  {systemLogs.map((log, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-2 font-mono text-sm hover:bg-muted/20 rounded"
                    >
                      <span className="text-muted-foreground">
                        [{log.time}]
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          log.level === "ERROR"
                            ? "bg-destructive text-destructive-foreground"
                            : log.level === "WARN"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-foreground">{log.message}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline">
                    Refresh
                  </Button>
                  <Button size="sm" variant="outline">
                    Export
                  </Button>
                  <Button size="sm" variant="outline">
                    Clear
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {currentSection === "settings" && (
            <div className="space-y-6">
              <h2 className="text-2xl text-primary">&gt; System Settings</h2>
              <div className="grid gap-6">
                <Card className="p-6 bg-card">
                  <h3 className="text-lg text-primary mb-4">
                    &gt; Security Configuration
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Two-Factor Authentication</span>
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/80"
                      >
                        ENABLED
                      </Button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Session Timeout</span>
                      <span className="text-secondary">30 minutes</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Password Policy</span>
                      <span className="text-secondary">Strong</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-card">
                  <h3 className="text-lg text-primary mb-4">
                    &gt; System Maintenance
                  </h3>
                  <div className="space-y-4">
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      Run System Backup
                    </Button>
                    <Button className="w-full bg-muted text-muted-foreground hover:bg-muted/80">
                      Clear Cache
                    </Button>
                    <Button className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/80">
                      Restart Services
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Terminal Footer */}
      <footer className="border-t border-border p-4 text-center text-muted-foreground">
        <p>
          &gt; Admin Panel v2.1.0 | Secure Access Only | Last Updated:
          2024-01-15
        </p>
      </footer>
    </div>
  );
}
