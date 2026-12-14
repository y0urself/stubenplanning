import { useEffect, useState } from "react";
import { Footprint } from "./Footprint";

type Module = {
  id: number;
  name: string;
  status: "planned" | "built";
  width_studs: number;
  depth_studs: number;
};

type Filter = "all" | Module["status"];

export function ModulePlan() {
  const [modules, setModules] = useState<Module[] | "error" | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/modules", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(response.statusText);
        const data: Module[] = await response.json();
        if (!controller.signal.aborted) setModules(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setModules("error");
      });
    return () => controller.abort();
  }, []);

  if (modules === null) return <p role="status">Loading modules…</p>;
  if (modules === "error") {
    return (
      <p role="alert">
        Could not load the build plan. Check that the API is running.{" "}
        <button onClick={() => window.location.reload()}>Retry</button>
      </p>
    );
  }
  if (!modules.length) return <p role="status">No modules in this project yet.</p>;

  const built = modules.filter((module) => module.status === "built").length;
  const visible = modules.filter((module) => filter === "all" || module.status === filter);

  return (
    <>
      <div className="progress">
        <progress value={built} max={modules.length} aria-label="Build progress" />
        {built} of {modules.length} modules built
      </div>
      <div className="toolbar">
        <h2>Modules</h2>
        <div role="group" aria-label="Filter by status">
          {(["all", "planned", "built"] as const).map((status) => (
            <button
              key={status}
              aria-pressed={status === filter}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      <ul aria-label="Modules" aria-live="polite">
        {visible.map((module) => (
          <li key={module.id} className={module.status}>
            <div className="drawing">
              <span className="status">{module.status}</span>
              <Footprint width={module.width_studs} depth={module.depth_studs} />
            </div>
            <div className="caption">
              <h3>{module.name}</h3>
              <span>
                {module.width_studs} × {module.depth_studs} studs
              </span>
            </div>
          </li>
        ))}
      </ul>
      {!visible.length && <p role="status">No {filter} modules.</p>}
    </>
  );
}
