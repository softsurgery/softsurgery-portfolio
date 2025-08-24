"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/layout/Nav";
import { Header } from "@/components/layout/Header";
import { UserPortal } from "@/components/admin/users/UserPortal";

export default function AdminPanel() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [displayText, setDisplayText] = useState("");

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
      <Header />
      <div className="flex">
        {/* Main Content */}
        <main className="flex flex-col flex-1 overflow-auto p-8 container mx-auto">
          {currentSection === "dashboard" && <div></div>}

          {currentSection === "users" && <UserPortal />}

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
