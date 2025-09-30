'use client';

import { ProcessingResult } from '../../types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@components/ui/table';
import { Separator } from '@components/ui/separator';
import { Badge } from '@components/ui/badge';
import { Calendar, Clock, Users } from 'lucide-react';

interface ResultsDisplayProps {
  result: ProcessingResult;
}

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  const { longestWorkingPair, allCollaborations } = result;

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Longest Working Pair
            </h3>
            <p className="text-sm text-gray-600">
              Employees who worked together the longest
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {longestWorkingPair.empId1}
            </div>
            <div className="text-sm text-gray-600">Employee #1</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {longestWorkingPair.empId2}
            </div>
            <div className="text-sm text-gray-600">Employee #2</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 flex items-center justify-center space-x-1">
              <Clock className="h-6 w-6" />
              <span>{longestWorkingPair.totalDays}</span>
            </div>
            <div className="text-sm text-gray-600">Total Days</div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Detailed Collaborations Table */}
      <div>
        <div className="flex items-center space-x-3 mb-4">
          <Calendar className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            All Employee Collaborations
          </h3>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="font-semibold">Employee #1</TableHead>
                <TableHead className="font-semibold">Employee #2</TableHead>
                <TableHead className="font-semibold">Project ID</TableHead>
                <TableHead className="font-semibold text-right">
                  Days Worked
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allCollaborations.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center py-8 text-gray-500"
                  >
                    No collaborations found
                  </TableCell>
                </TableRow>
              ) : (
                allCollaborations
                  .sort((a, b) => b.daysWorked - a.daysWorked)
                  .map((collab, index) => (
                    <TableRow
                      key={`${collab.empId1}-${collab.empId2}-${collab.projectId}`}
                      className={
                        collab.empId1 === longestWorkingPair.empId1 &&
                        collab.empId2 === longestWorkingPair.empId2
                          ? 'bg-blue-50 hover:bg-blue-100'
                          : index % 2 === 0
                            ? 'bg-white'
                            : 'bg-gray-50'
                      }
                    >
                      <TableCell className="font-medium">
                        {collab.empId1}
                        {collab.empId1 === longestWorkingPair.empId1 &&
                          collab.empId2 === longestWorkingPair.empId2 && (
                            <Badge variant="secondary" className="ml-2 text-xs">
                              Longest Pair
                            </Badge>
                          )}
                      </TableCell>
                      <TableCell className="font-medium">
                        {collab.empId2}
                      </TableCell>
                      <TableCell>{collab.projectId}</TableCell>
                      <TableCell className="text-right">
                        <span className="font-medium">{collab.daysWorked}</span>
                        <span className="text-sm text-gray-500 ml-1">days</span>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </div>

        {allCollaborations.length > 0 && (
          <div className="mt-4 text-sm text-gray-600">
            <p>
              Showing {allCollaborations.length} collaboration
              {allCollaborations.length !== 1 ? 's' : ''} across all projects
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
