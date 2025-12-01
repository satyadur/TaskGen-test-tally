"use client";

import { useState } from "react";
import { useTasks, useDeleteTask } from "@/hooks/useTasks";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, CheckCircle2, Clock } from "lucide-react";
import TaskForm from "@/components/tasks/TaskForm";
import EditTaskForm from "@/components/tasks/EditTaskForm";
import DashboardHeader from "@/components/layout/DashboardHeader";
import { Task } from "@/types";
import { useAuthStore } from "@/store/useAuthStore";

export default function Dashboard() {
  const { data, isLoading } = useTasks(1);
  const deleteTask = useDeleteTask();
  const { isAdmin } = useAuthStore();

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const tasks = data?.tasks || [];
  const hasTasks = tasks.length > 0;

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setEditOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">My Tasks</h2>
            <p className="text-muted-foreground mt-2">
              {hasTasks
                ? `You have ${tasks.length} active task${tasks.length > 1 ? "s" : ""}`
                : "Start by creating your first task"}
            </p>
          </div>

          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full sm:w-auto shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
              </DialogHeader>
              <TaskForm onSuccess={() => setCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {!isLoading && !hasTasks && (
          <div className="text-center py-24">
            <div className="bg-muted/50 border-2 border-dashed rounded-xl w-32 h-32 mx-auto mb-8 flex items-center justify-center">
              <CheckCircle2 className="w-16 h-16 text-muted-foreground/50" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">No tasks yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Get started by creating your first task. Stay organized and boost your productivity!
            </p>
            <Button size="lg" className="shadow-lg" onClick={() => setCreateOpen(true)}>
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Task
            </Button>
          </div>
        )}

        {!isLoading && hasTasks && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <Card key={task._id} className="hover:shadow-xl transition-all duration-300 border hover:border-primary/20">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold line-clamp-2">{task.title}</h3>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleEdit(task)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      {isAdmin() && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-red-600 hover:bg-red-50"
                          onClick={() => deleteTask.mutate(task._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-6 min-h-[60px] line-clamp-3">
                    {task.description || "No description provided"}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {task.status === "completed" ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          <Badge variant="default" className="bg-green-600">Completed</Badge>
                        </>
                      ) : (
                        <>
                          <Clock className="w-5 h-5 text-amber-600" />
                          <Badge variant="secondary">Pending</Badge>
                        </>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(task.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-muted rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-muted rounded w-full mb-2"></div>
                  <div className="h-4 bg-muted rounded w-5/6"></div>
                  <div className="flex justify-between mt-6">
                    <div className="h-8 bg-muted rounded-full w-24"></div>
                    <div className="h-4 bg-muted rounded w-20"></div>
                  </div>
                </CardContent>
              </Card>)
            )}
          </div>
        )}
      </main>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          {editingTask && (
            <EditTaskForm task={editingTask} onSuccess={() => setEditOpen(false)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}