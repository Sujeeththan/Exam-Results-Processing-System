"use client";

import { StudentResult } from "@/lib/processor";
import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResultsTableProps {
  data: StudentResult[];
}

type SortField = "id" | "name" | "course" | "mark" | "grade";
type SortDirection = "asc" | "desc";

export function ResultsTable({ data }: ResultsTableProps) {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Filter
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.id.toLowerCase().includes(lowerSearch) ||
          item.name.toLowerCase().includes(lowerSearch) ||
          item.course.toLowerCase().includes(lowerSearch)
      );
    }

    // Sort
    result.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [data, search, sortField, sortDirection]);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case "B": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      case "C": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case "F": return "text-destructive bg-destructive/10 border-destructive/20";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by ID, Name or Course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
        />
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                {[
                  { key: "id", label: "ID" },
                  { key: "name", label: "Student Name" },
                  { key: "course", label: "Course" },
                  { key: "mark", label: "Mark" },
                  { key: "grade", label: "Grade" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key as SortField)}
                    className="group px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer select-none hover:text-foreground hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity">
                         {sortField === col.key && sortDirection === "asc" ? <ChevronUp className="w-3 h-3" /> : sortField === col.key && sortDirection === "desc" ? <ChevronDown className="w-3 h-3" /> : null}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAndSortedData.length > 0 ? (
                filteredAndSortedData.map((student) => (
                  <tr
                    key={student.id}
                    className="group hover:bg-muted/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {student.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground/80">
                      {student.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {student.course}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {student.mark}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center justify-center w-8 h-8 text-sm font-bold rounded-full border",
                          getGradeColor(student.grade)
                        )}
                      >
                        {student.grade}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
