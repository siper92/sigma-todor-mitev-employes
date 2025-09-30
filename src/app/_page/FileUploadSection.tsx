'use client';

import React, { useState } from 'react';
import { FileUpload } from '@/app/_page/FileUpload';
import { Button } from '@components/ui/button';
import { Separator } from '@components/ui/separator';
import { ResultsDisplay } from '@/app/_page/ResultsDisplay';
import { ProcessingResult } from '@/types';
import { getErrorMessage } from '@lib/errors';
import { Clock, Users } from 'lucide-react';

interface Props {
  className?: string;
  children?: React.ReactNode;
}

const FileUploadSection: React.FC<Props> = props => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handleFileRemove = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  const processFile = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('/api/process-csv', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(getErrorMessage(data, 'Failed to process CSV file'));
      }

      setResult(data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Upload CSV File
          </h2>
          <FileUpload
            onFileSelect={handleFileSelect}
            onFileRemove={handleFileRemove}
            selectedFile={selectedFile}
            isProcessing={isProcessing}
          />
        </div>

        {selectedFile && !result && (
          <div className="flex justify-center">
            <Button
              onClick={processFile}
              disabled={isProcessing}
              className="px-8"
            >
              {isProcessing ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Users className="mr-2 h-4 w-4" />
                  Analyze Employee Pairs
                </>
              )}
            </Button>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="text-red-800">
              <strong>Error:</strong> {error}
            </div>
          </div>
        )}

        {result && (
          <>
            <Separator />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Analysis Results
              </h2>
              <ResultsDisplay result={result} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUploadSection;
