"use client";

import React, { useState, useRef } from 'react';
import { FaFileAlt, FaUpload, FaFolder, FaSearch, FaTrash, FaDownload, FaSpinner } from 'react-icons/fa';
import { BusinessLayout } from '@/components/business';
import { useParams } from 'next/navigation';
import config from '@/app/core/config';

export default function FilesPage() {
  const { id } = useParams() as { id: string };
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{
    fileName: string;
    fileType: string;
    fileSize: number;
    uploadDate: string;
    textLength: number;
    chunks: number;
    status: 'processed' | 'failed';
  }>>([]);
  const [uploadMessage, setUploadMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Client-side validation functions
  const validateFileSize = (files: File[]): { valid: boolean; error?: string } => {
    const maxSizeMB = config.MAX_FILE_UPLOAD_STORAGE_MB;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    
    // Check total size of all files combined
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const totalSizeMB = totalSize / (1024 * 1024);
    
    if (totalSize > maxSizeBytes) {
      return {
        valid: false,
        error: `Total file size (${totalSizeMB.toFixed(2)}MB) exceeds maximum storage limit of ${maxSizeMB}MB. Please reduce the number of files or their sizes.`
      };
    }
    
    return { valid: true };
  };

  const validateFileTypes = (files: File[]): { valid: boolean; error?: string } => {
    const supportedTypes = ['.txt', '.md', '.docx']; // TODO: Add PDF back later
    
    const invalidFiles = files.filter(file => {
      const extension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
      return !supportedTypes.includes(extension);
    });

    if (invalidFiles.length > 0) {
      return {
        valid: false,
        error: `Unsupported file types: ${invalidFiles.map(f => f.name).join(', ')}. Supported types: ${supportedTypes.join(', ')}`
      };
    }
    
    return { valid: true };
  };

  // Fetch file metadata from database
  const fetchFileMetadata = async () => {
    try {
      const response = await fetch(`/api/business/files/metadata?business_id=${id}`);
      const result = await response.json();
      
      if (result.success) {
        setUploadedFiles(result.data || []);
      } else {
        console.error('Failed to fetch file metadata:', result.message);
      }
    } catch (error) {
      console.error('Error fetching file metadata:', error);
    }
  };

  // Load file metadata on component mount
  React.useEffect(() => {
    fetchFileMetadata();
  }, [id]);

  // Delete file metadata and vectors
  const handleDeleteFile = async (fileName: string) => {
    if (!confirm(`Are you sure you want to delete "${fileName}"? This will remove the file from your knowledge base permanently.`)) {
      return;
    }

    try {
      setUploadMessage(`Deleting ${fileName}...`);
      
      const response = await fetch(`/api/business/files/metadata?business_id=${id}&file_name=${encodeURIComponent(fileName)}`, {
        method: 'DELETE',
      });
      
      const result = await response.json();
      
      if (result.success) {
        setUploadMessage(`✅ Successfully deleted ${fileName} from knowledge base`);
        // Refresh file metadata from database
        await fetchFileMetadata();
      } else {
        setUploadMessage(`❌ Error deleting file: ${result.message}`);
      }
    } catch (error) {
      setUploadMessage(`❌ Error deleting file: ${error}`);
    }
  };

  const handleFileUpload = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    
    // Validate file size
    const sizeValidation = validateFileSize(fileArray);
    if (!sizeValidation.valid) {
      setUploadMessage(`Error: ${sizeValidation.error}`);
      return;
    }
    
    // Validate file types
    const typeValidation = validateFileTypes(fileArray);
    if (!typeValidation.valid) {
      setUploadMessage(`Error: ${typeValidation.error}`);
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadMessage('');

    try {
      const formData = new FormData();
      formData.append('business_id', id);
      
      fileArray.forEach(file => {
        formData.append('files', file);
      });

      setUploadProgress(25);

      const response = await fetch('/api/business/files/upload', {
        method: 'POST',
        body: formData,
      });

      setUploadProgress(75);

      const result = await response.json();

      if (result.success) {
        setUploadMessage(`Success: ${result.message}`);
        setUploadProgress(100);
        
        // Refresh file metadata from database
        await fetchFileMetadata();
      } else {
        setUploadMessage(`Error: ${result.message}`);
      }
    } catch (error) {
      setUploadMessage(`Error: Failed to upload files - ${error}`);
    } finally {
      setIsUploading(false);
      setTimeout(() => {
        setUploadProgress(0);
        setUploadMessage('');
      }, 3000);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <BusinessLayout
      title="Files"
      subtitle="Upload and manage files to build your knowledge base"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Knowledge Base" },
        { label: "Files" }
      ]}
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="min-h-screen bg-slate-950">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <FaFileAlt className="w-8 h-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-white">Files</h1>
            </div>
            <p className="text-slate-400 text-lg">
              Upload and manage files to build your knowledge base
            </p>
          </div>

          {/* Upload Section */}
          <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-700 p-6 mb-6">
            <div 
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-400 bg-blue-900/20' 
                  : isUploading 
                    ? 'border-blue-500 bg-blue-900/10' 
                    : 'border-slate-600'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".txt,.md,.docx"
                onChange={handleFileInputChange}
                className="hidden"
              />
              
              {isUploading ? (
                <FaSpinner className="w-12 h-12 text-blue-400 mx-auto mb-4 animate-spin" />
              ) : (
                <FaUpload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              )}
              
              <h3 className="text-lg font-medium text-white mb-2">
                {isUploading ? 'Processing Files...' : 'Upload Files'}
              </h3>
              
              <p className="text-slate-400 mb-4">
                Drag and drop files here, or click to browse. Supported formats: .TXT, .MD, .DOCX
                <br />
                <span className="text-sm text-slate-500">
                  Maximum total size: {config.MAX_FILE_UPLOAD_STORAGE_MB}MB for all files combined
                </span>
              </p>
              
              {isUploading && (
                <div className="mb-4">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-slate-400 mt-2">{uploadProgress}% complete</p>
                </div>
              )}
              
              <button 
                onClick={openFileDialog}
                disabled={isUploading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? 'Processing...' : 'Choose Files'}
              </button>
              
              {uploadMessage && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${
                  uploadMessage.startsWith('Success') 
                    ? 'bg-green-900/30 text-green-400 border border-green-700' 
                    : 'bg-red-900/30 text-red-400 border border-red-700'
                }`}>
                  {uploadMessage}
                </div>
              )}
            </div>
          </div>

          {/* File Management */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* File List */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-700">
                <div className="px-6 py-4 border-b border-slate-700">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Uploaded Files</h2>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors">
                        <FaSearch className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-md transition-colors">
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  {uploadedFiles.length === 0 ? (
                    <div className="text-center text-slate-400 py-12">
                      <FaFolder className="w-16 h-16 mx-auto mb-4 text-slate-500" />
                      <p className="text-lg font-medium mb-2 text-white">No files uploaded yet</p>
                      <p className="text-sm">Upload your first file to start building your knowledge base</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <h4 className="text-white font-medium mb-4">Recently Uploaded Files</h4>
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                          <div className="flex items-center gap-3">
                            <FaFileAlt className={`w-5 h-5 ${file.status === 'processed' ? 'text-green-400' : 'text-red-400'}`} />
                            <div>
                              <p className="text-white font-medium">{file.fileName}</p>
                              <div className="text-slate-400 text-sm space-y-1">
                                <p>{(file.fileSize / 1024 / 1024).toFixed(2)} MB • {file.fileType}</p>
                                <p>
                                  {file.status === 'processed' 
                                    ? `✅ Processed: ${file.textLength} chars, ${file.chunks} chunks`
                                    : '❌ Processing failed'
                                  }
                                </p>
                                <p className="text-xs">
                                  {new Date(file.uploadDate).toLocaleDateString()} at {new Date(file.uploadDate).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-md transition-colors">
                              <FaDownload className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteFile(file.fileName)}
                              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-md transition-colors"
                            >
                              <FaTrash className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* File Stats */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">File Statistics</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Total Files</span>
                    <span className="font-semibold text-white">{uploadedFiles.length}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Processed Files</span>
                    <span className="font-semibold text-green-400">
                      {uploadedFiles.filter(f => f.status === 'processed').length}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Failed Files</span>
                    <span className="font-semibold text-red-400">
                      {uploadedFiles.filter(f => f.status === 'failed').length}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Total Size</span>
                    <span className="font-semibold text-white">
                      {(uploadedFiles.reduce((acc, file) => acc + file.fileSize, 0) / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Storage Limit</span>
                    <span className="font-semibold text-white">
                      {config.MAX_FILE_UPLOAD_STORAGE_MB} MB
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Storage Used</span>
                    <span className={`font-semibold ${
                      (uploadedFiles.reduce((acc, file) => acc + file.fileSize, 0) / 1024 / 1024) / config.MAX_FILE_UPLOAD_STORAGE_MB > 0.8 
                        ? 'text-red-400' 
                        : (uploadedFiles.reduce((acc, file) => acc + file.fileSize, 0) / 1024 / 1024) / config.MAX_FILE_UPLOAD_STORAGE_MB > 0.6
                        ? 'text-yellow-400'
                        : 'text-green-400'
                    }`}>
                      {((uploadedFiles.reduce((acc, file) => acc + file.fileSize, 0) / 1024 / 1024) / config.MAX_FILE_UPLOAD_STORAGE_MB * 100).toFixed(1)}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Total Chunks</span>
                    <span className="font-semibold text-white">
                      {uploadedFiles.reduce((acc, file) => acc + file.chunks, 0)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Last Updated</span>
                    <span className="font-semibold text-white">
                      {uploadedFiles.length > 0 ? 'Just now' : 'Never'}
                    </span>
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
