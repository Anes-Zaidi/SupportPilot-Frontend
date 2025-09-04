"use client";

import React from 'react';
import { FaFileAlt, FaUpload, FaFolder, FaSearch, FaTrash, FaDownload } from 'react-icons/fa';
import { BusinessLayout } from '@/components/business';
import { useParams } from 'next/navigation';

export default function FilesPage() {
  const { id } = useParams() as { id: string };
  return (
    <BusinessLayout
      title="Files"
      subtitle="Upload and manage files to build your knowledge base"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Sources", href: `/my-businesses/dashboard/${id}/sources` },
        { label: "Files" }
      ]}
    >
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <FaFileAlt className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Files</h1>
            </div>
            <p className="text-gray-600 text-lg">
              Upload and manage files to build your knowledge base
            </p>
          </div>

          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <FaUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Files</h3>
              <p className="text-gray-500 mb-4">
                Drag and drop files here, or click to browse. Supported formats: PDF, DOC, TXT, CSV
              </p>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Choose Files
              </button>
            </div>
          </div>

          {/* File Management */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* File List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Uploaded Files</h2>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors">
                        <FaSearch className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors">
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="text-center text-gray-500 py-12">
                    <FaFolder className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium mb-2">No files uploaded yet</p>
                    <p className="text-sm">Upload your first file to start building your knowledge base</p>
                  </div>
                </div>
              </div>
            </div>

            {/* File Stats */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">File Statistics</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Files</span>
                    <span className="font-semibold text-gray-900">0</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Size</span>
                    <span className="font-semibold text-gray-900">0 MB</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Last Updated</span>
                    <span className="font-semibold text-gray-900">Never</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}
