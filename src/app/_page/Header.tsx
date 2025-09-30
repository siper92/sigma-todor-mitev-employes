import React from 'react';
import { BarChart } from 'lucide-react';

interface Props {
  className?: string;
  children?: React.ReactNode;
}

const Header: React.FC<Props> = props => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center space-x-3 mb-4">
        <div className="p-3 bg-blue-100 rounded-lg">
          <BarChart className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">
          Sigma Task - Employee Pair Analyzer
        </h1>
      </div>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        CSV upload and analysis tool to find employee project collaborations
      </p>
    </div>
  );
};

export default Header;
