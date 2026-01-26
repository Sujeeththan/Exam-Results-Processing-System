"use client";

import { useState } from "react";
import { FileUploader } from "@/components/FileUploader";
import { StatsGrid } from "@/components/StatsGrid";
import { ResultsTable } from "@/components/ResultsTable";
import { processResults, generateSummary, StudentResult, ResultsSummary } from "@/lib/processor";
import { motion } from "framer-motion";

export default function Home() {
  const [results, setResults] = useState<StudentResult[]>([]);
  const [summary, setSummary] = useState<ResultsSummary | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const handleFileLoaded = (content: string) => {
    const { results: processedResults, errors: processingErrors } = processResults(content);
    
    if (processingErrors.length > 0) {
      setErrors(processingErrors);
      // If there are valid results despite errors, we could show them, but here we just show what we have
      // Decided to show results only if > 0
    } else {
        setErrors([]);
    }

    setResults(processedResults);
    setSummary(generateSummary(processedResults));
  };

  return (
    <main className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="text-center space-y-4 mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent"
          >
            Exam Results Processor
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.1 }}
             className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Upload your student data file (.txt or .csv) to generate instant analytics and beautiful reports.
          </motion.p>
        </header>

        <FileUploader onFileLoaded={handleFileLoaded} />

        {errors.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="bg-destructive/10 border border-destructive/20 text-destructive rounded-xl p-4 max-h-40 overflow-y-auto"
          >
            <h3 className="font-semibold mb-2">Processing Errors:</h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </motion.div>
        )}

        {summary && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <StatsGrid summary={summary} />
            <ResultsTable data={results} />
          </motion.div>
        )}
      </div>
    </main>
  );
}
