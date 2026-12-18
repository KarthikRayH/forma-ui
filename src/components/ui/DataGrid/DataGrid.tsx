"use client";
import * as React from "react";
import { Table, type TableProps } from "../Table/index.js";
/** Explore records with filtering, selection and a sticky header enabled. */
export const DataGrid = React.forwardRef<HTMLTableElement, TableProps>(
  function DataGrid(props, ref) {
    return (
      <Table sticky selectable searchable pageSize={25} {...props} ref={ref} />
    );
  },
);
export type DataGridProps = React.ComponentPropsWithoutRef<typeof DataGrid>;
