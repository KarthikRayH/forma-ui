import { useState } from "react";
import { z } from "zod";
import { Plus, Pencil } from "lucide-react";
import {
  DataGrid,
  Dialog,
  Badge,
  Button,
  Form,
  Input,
  FormField,
  Select,
  Stat,
  Grid,
  IconButton,
  useSchemaForm,
  useToast,
  ErrorMessage,
} from "../src";
import type { Project } from "./api";
import { request } from "./client";
const schema = z.object({
  name: z.string().trim().min(1, "Enter a project name").max(60),
  status: z.enum(["Planning", "Active", "Complete"]),
});
export function ProjectForm({
  item,
  done,
}: {
  item: Project | null;
  done: (p: Project[]) => void;
}) {
  const form = useSchemaForm(schema);
  const [error, set] = useState(false);
  return (
    <Form
      methods={form}
      className="fu-stack"
      onSubmit={async (data) => {
        set(false);
        try {
          const s = await request(
            item ? "projects/" + item.id : "projects",
            data,
            item ? "PUT" : "POST",
          );
          done(s.projects);
        } catch {
          set(true);
        }
      }}
    >
      <FormField
        label="Project name"
        error={form.formState.errors.name?.message}
      >
        <Input
          defaultValue={item?.name}
          {...form.register("name")}
          maxLength={60}
        />
      </FormField>
      <FormField label="Status">
        <Select
          {...form.register("status")}
          defaultValue={item?.status}
          options={schema.shape.status.options.map((value) => ({
            value,
            label: value,
          }))}
        />
      </FormField>
      {error && (
        <ErrorMessage>Could not save this project. Try again.</ErrorMessage>
      )}
      <Button loading={form.formState.isSubmitting} type="submit">
        {item ? "Save changes" : "Create project"}
      </Button>
    </Form>
  );
}
export function Examples({
  projects,
  setProjects,
}: {
  projects: Project[];
  setProjects: (p: Project[]) => void;
}) {
  const [active, edit] = useState<Project | null | undefined>();
  const notify = useToast();
  return (
    <div className="dashboard">
      <span>Examples / Project dashboard</span>
      <div className="demo-tools">
        <h1>Projects</h1>
        <Button onClick={() => edit(null)}>
          <Plus size={18} />
          New project
        </Button>
      </div>
      <Grid>
        {schema.shape.status.options.map((label) => (
          <Stat
            key={label}
            label={label}
            value={projects.filter((p) => p.status === label).length}
          />
        ))}
      </Grid>
      <DataGrid
        aria-label="Projects"
        rows={projects}
        selectable={false}
        pageSize={8}
        columns={[
          { key: "name", label: "Project" },
          {
            key: "status",
            label: "Status",
            render: (r) => (
              <Badge
                dot
                intent={
                  r.status === "Planning"
                    ? "warning"
                    : r.status === "Active"
                      ? "info"
                      : "success"
                }
              >
                {r.status}
              </Badge>
            ),
          },
          {
            key: "id",
            label: "Edit",
            render: (r) => (
              <IconButton
                aria-label={"Edit " + r.name}
                onClick={() => edit(projects.find((p) => p.id === r.id))}
              >
                <Pencil size={16} />
              </IconButton>
            ),
          },
        ]}
      />
      <Dialog
        title={active ? "Edit project" : "New project"}
        open={active !== undefined}
        onOpenChange={(v) => {
          if (!v) edit(undefined);
        }}
      >
        {active !== undefined && (
          <ProjectForm
            item={active}
            done={(p) => {
              edit(undefined);
              setProjects(p);
              notify({ title: active ? "Project updated" : "Project created" });
            }}
          />
        )}
      </Dialog>
    </div>
  );
}
