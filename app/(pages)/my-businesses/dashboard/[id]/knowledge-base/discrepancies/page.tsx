"use client";

import React, { useState } from 'react';
import { FaExclamationTriangle, FaCheck, FaTimes, FaEye, FaTrash } from 'react-icons/fa';

interface Discrepancy {
  id: string;
  type: 'conflict' | 'duplicate' | 'outdated' | 'incomplete';
  description: string;
  source1: string;
  source2: string;
  status: 'pending' | 'resolved' | 'ignored';
  createdAt: string;
}

export default function DiscrepanciesPage() {
  const [discrepancies, setDiscrepancies] = useState<Discrepancy[]>([
    {
      id: '1',
      type: 'conflict',
      description: 'Product pricing differs between website and database',
      source1: 'Website: $29.99',
      source2: 'Database: $24.99',
      status: 'pending',
      createdAt: '2025-01-15'
    },
    {
      id: '2',
      type: 'duplicate',
      description: 'Duplicate FAQ entries found',
      source1: 'FAQ #1: "How to reset password?"',
      source2: 'FAQ #3: "How to reset password?"',
      status: 'resolved',
      createdAt: '2025-01-14'
    }
  ]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'conflict': return 'bg-red-100 text-red-800';
      case 'duplicate': return 'bg-yellow-100 text-yellow-800';
      case 'outdated': return 'bg-orange-100 text-orange-800';
      case 'incomplete': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'ignored': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleResolve = (id: string) => {
    setDiscrepancies(prev => prev.map(d => 
      d.id === id ? { ...d, status: 'resolved' as const } : d
    ));
  };

  const handleIgnore = (id: string) => {
    setDiscrepancies(prev => prev.map(d => 
      d.id === id ? { ...d, status: 'ignored' as const } : d
    ));
  };

  const handleDelete = (id: string) => {
    setDiscrepancies(prev => prev.filter(d => d.id !== id));
  };

  const pendingCount = discrepancies.filter(d => d.status === 'pending').length;
  const resolvedCount = discrepancies.filter(d => d.status === 'resolved').length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Data Discrepancies</h2>
        <p className="text-gray-600">Review and resolve conflicts in your knowledge base</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <FaExclamationTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <FaCheck className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-gray-900">{resolvedCount}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FaEye className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{discrepancies.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Discrepancies List */}
      {discrepancies.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <FaExclamationTriangle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium mb-2">No discrepancies found</p>
          <p className="text-sm">Your knowledge base is consistent across all sources</p>
        </div>
      ) : (
        <div className="space-y-4">
          {discrepancies.map((discrepancy) => (
            <div key={discrepancy.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getTypeColor(discrepancy.type)}`}>
                      {discrepancy.type.charAt(0).toUpperCase() + discrepancy.type.slice(1)}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(discrepancy.status)}`}>
                      {discrepancy.status.charAt(0).toUpperCase() + discrepancy.status.slice(1)}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900 mb-2">{discrepancy.description}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Source 1:</span>
                      <p className="text-gray-600">{discrepancy.source1}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Source 2:</span>
                      <p className="text-gray-600">{discrepancy.source2}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Detected: {discrepancy.createdAt}
                  </div>
                </div>
                
                {discrepancy.status === 'pending' && (
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleResolve(discrepancy.id)}
                      className="text-green-600 hover:text-green-800 hover:bg-green-50 p-2 rounded transition-colors"
                      title="Mark as resolved"
                    >
                      <FaCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleIgnore(discrepancy.id)}
                      className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 p-2 rounded transition-colors"
                      title="Ignore discrepancy"
                    >
                      <FaTimes className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(discrepancy.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition-colors"
                      title="Delete discrepancy"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
