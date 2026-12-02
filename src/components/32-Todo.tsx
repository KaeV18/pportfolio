import { showTodos } from "@/content/site";

/* Placeholder for content Kenisha still has to supply. Renders only in preview builds (NEXT_PUBLIC_SHOW_TODO=1). */
export default function Todo({ children }: { children: React.ReactNode }) {
  if (!showTodos) return null;
  return <div className="todo-slot" role="note"><b>TODO:</b> {children}</div>;
}
