export interface StudentResult {
  id: string;
  name: string;
  course: string;
  mark: number;
  grade: string;
}

export interface ResultsSummary {
  total: number;
  passed: number;
  passPercentage: number;
  failed: number;
  failPercentage: number;
  average: number;
  highest: number;
  lowest: number;
}

export function calculateGrade(mark: number): string {
  if (mark >= 75 && mark <= 100) return "A";
  if (mark >= 65 && mark <= 74) return "B";
  if (mark >= 50 && mark <= 64) return "C";
  return "F";
}

export function processResults(fileContent: string): { results: StudentResult[]; errors: string[] } {
  const lines = fileContent.split(/\r?\n/);
  const results: StudentResult[] = [];
  const errors: string[] = [];

  lines.forEach((line, index) => {
    if (!line.trim()) return;

    const parts = line.split(",").map((s) => s.trim());
    if (parts.length !== 4) {
      errors.push(`Line ${index + 1}: Invalid record format (expected 4 fields)`);
      return;
    }

    const [id, name, course, markStr] = parts;
    const mark = parseInt(markStr, 10);

    if (isNaN(mark)) {
      errors.push(`Line ${index + 1}: Invalid mark format for ${name}`);
      return;
    }

    if (mark < 0 || mark > 100) {
      errors.push(`Line ${index + 1}: Invalid mark range (${mark}) for ${name}`);
      return;
    }

    results.push({
      id,
      name,
      course,
      mark,
      grade: calculateGrade(mark),
    });
  });

  return { results, errors };
}

export function generateSummary(results: StudentResult[]): ResultsSummary {
  if (results.length === 0) {
    return {
      total: 0,
       passed: 0,
      passPercentage: 0,
      failed: 0,
      failPercentage: 0,
      average: 0,
      highest: 0,
      lowest: 0,
    };
  }

  const marks = results.map((r) => r.mark);
  const passed = results.filter((r) => r.grade !== "F").length; // Assuming F is fail, logic in python was >= 50 is pass which matches C,B,A
  // Python logic: passed = sum(1 for m in marks if m >= 50)
  // My calculateGrade: >= 50 is C, B, A. So F is < 50. Correct.
  
  const failed = results.length - passed;
  const total = results.length;
  const average = marks.reduce((a, b) => a + b, 0) / total;
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  return {
    total,
    passed,
    passPercentage: (passed / total) * 100,
    failed,
    failPercentage: (failed / total) * 100,
    average,
    highest,
    lowest,
  };
}
