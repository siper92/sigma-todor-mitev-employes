import React from 'react';

interface Props {
  className?: string;
  children?: React.ReactNode;
}

const SampleDataInfo: React.FC<Props> = props => {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-blue-900 mb-2">
        Expected CSV Format
      </h3>
      <div className="text-sm text-blue-800 space-y-2">
        <p>Your CSV file should have the following columns:</p>
        <code className="block bg-white p-3 rounded border font-mono text-sm">
          EmpID, ProjectID, DateFrom, DateTo
          <br />
          143, 12, 2013-11-01, 2014-01-05
          <br />
          218, 10, 2012-05-16, NULL
          <br />
          143, 10, 2009-01-01, 2011-04-27
        </code>
        <ul className="space-y-1">
          <li>
            • <strong>DateTo</strong> can be NULL (treated as today)
          </li>
          <li>• Multiple date formats are supported</li>
          <li>• File size limit: 10MB</li>
        </ul>
      </div>
    </div>
  );
};

export default SampleDataInfo;
