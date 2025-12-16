"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  UploadCloud, 
  FolderOpen, 
  Search, 
  Trash2, 
  Download, 
  Loader2, 
  Database, 
  Server, 
  CheckCircle2, 
  AlertTriangle,
  HardDrive
} from 'lucide-react';
import { BusinessLayout } from '@/components/business';
import { useParams } from 'next/navigation';
import config from '@/app/core/config';
import { deleteFileVectors, fetchFilesMetadata, uploadFiles } from './actions';
import { logger } from '@/app/core';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';

export type FileMetadata = {
  id : string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadDate: string;
  textLength: number;
  chunks: number;
  status: 'processed' | 'failed';
};

export default function FilesPage() {
  const { id, b_id } = useParams() as { id: string; b_id: string };
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<FileMetadata[]>([]);
  const [uploadMessage, setUploadMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Validation Logic
  const validateFileSize = (files: File[]) => {
    const maxSizeMB = config.MAX_FILE_UPLOAD_STORAGE_MB;
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    if (totalSize > maxSizeMB * 1024 * 1024) {
      return { valid: false, error: `Total size exceeds ${maxSizeMB}MB limit.` };
    }
    return { valid: true };
  };

  const validateFileTypes = (files: File[]) => {
    const supportedTypes = ['.txt', '.md', '.docx'];
    const invalid = files.filter(f => !supportedTypes.some(ext => f.name.toLowerCase().endsWith(ext)));
    if (invalid.length > 0) return { valid: false, error: `Unsupported types: ${invalid.map(f => f.name).join(', ')}` };
    return { valid: true };
  };

  const fetchFileMetadataWrapper = async () => {
    try {
      const result = await fetchFilesMetadata(parseInt(id));
      if (result.success) setUploadedFiles(result.content || []);
    } catch (error) {
      console.error('Error fetching file metadata');
    }
  };

  useEffect(() => { fetchFileMetadataWrapper(); }, [id]);

  const handleDeleteFile = async (fileName: string, files: FileMetadata[]) => {
    if (!confirm(`Delete "${fileName}" permanently?`)) return;
    try {
      setUploadMessage({ type: 'success', text: `Deleting ${fileName}...` });
      const result = await deleteFileVectors(parseInt(b_id), parseInt(id), encodeURIComponent(fileName), files);
      if (result.success) {
        setUploadMessage({ type: 'success', text: `Deleted ${fileName}` });
        await fetchFileMetadataWrapper();
      } else {
        setUploadMessage({ type: 'error', text: result.message! });
      }
    } catch (error: any) {
      setUploadMessage({ type: 'error', text: error.message });
    }
  };

  const handleFileUpload = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const sizeCheck = validateFileSize(fileArray);
    if (!sizeCheck.valid) {
      setUploadMessage({ type: 'error', text: sizeCheck.error || 'Size error' });
      return;
    }
    const typeCheck = validateFileTypes(fileArray);
    if (!typeCheck.valid) {
      setUploadMessage({ type: 'error', text: typeCheck.error || 'Type error' });
      return;
    }

    setIsUploading(true);
    setUploadProgress(25);
    setUploadMessage(null);

    try {
      const result = await uploadFiles(parseInt(b_id), parseInt(id), fileArray);
      setUploadProgress(75);
      if (result.success) {
        setUploadMessage({ type: 'success', text: result.message! });
        setUploadProgress(100);
        await fetchFileMetadataWrapper();
      } else {
        setUploadMessage({ type: 'error', text: result.message! });
      }
    } catch (error: any) {
      setUploadMessage({ type: 'error', text: error.message });
    } finally {
      setIsUploading(false);
      setTimeout(() => { setUploadProgress(0); setUploadMessage(null); }, 3000);
    }
  };

  // Drag Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files);
  };

  return (
    <BusinessLayout
      title="Knowledge Base"
      subtitle="Data Ingestion & Management"
      breadcrumbs={[
        { label: "Dashboard", href: `/dashboard/${b_id}/copilots` },
        { label: "Knowledge Base" },
        { label: "Files" }
      ]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
            <Database size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">File Management</h1>
            <p className="text-slate-400 text-sm">Upload documents to train your Copilot's knowledge base.</p>
          </div>
        </div>

        {/* --- UPLOAD ZONE --- */}
        <div className="relative">
          <div
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 relative overflow-hidden group
              ${dragActive 
                ? 'border-indigo-500 bg-indigo-500/5 scale-[1.01]' 
                : 'border-slate-700 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-900'
              }
            `}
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
              onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files)}
              className="hidden"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors duration-300
                ${isUploading ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400 group-hover:text-white group-hover:bg-slate-700'}
              `}>
                {isUploading ? <Loader2 className="animate-spin w-8 h-8" /> : <UploadCloud className="w-8 h-8" />}
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">
                {isUploading ? 'Ingesting Data...' : 'Drop files to upload'}
              </h3>
              <p className="text-slate-500 text-sm max-w-sm mb-6">
                Support for .txt, .md, .docx. Max {config.MAX_FILE_UPLOAD_STORAGE_MB}MB total.
              </p>

              {isUploading && (
                <div className="w-full max-w-xs mb-4">
                  <Progress value={uploadProgress} className="h-1.5 bg-slate-800"  />
                  <p className="text-xs text-indigo-400 mt-2 font-mono">{uploadProgress}% COMPLETE</p>
                </div>
              )}

              <Button 
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
              >
                Browse Files
              </Button>

              {uploadMessage && (
                <div className={`mt-6 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2
                  ${uploadMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}
                `}>
                  {uploadMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                  {uploadMessage.text}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* File List */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Toolbar */}
            <div className="flex items-center justify-between bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <h2 className="text-sm font-semibold text-white px-2">Knowledge Index</h2>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <Input 
                    placeholder="Search files..." 
                    className="h-9 pl-9 w-48 bg-slate-950 border-slate-800 focus:ring-indigo-500 text-xs"
                  />
                </div>
              </div>
            </div>

            {uploadedFiles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 border border-dashed border-slate-800 rounded-xl bg-slate-900/20">
                <FolderOpen className="w-12 h-12 text-slate-700 mb-4" />
                <p className="text-slate-500 font-medium">No documents indexed</p>
                <p className="text-slate-600 text-sm">Upload files to populate the knowledge base.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="group flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-indigo-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-lg ${file.status === 'processed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{file.fileName}</h4>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-mono">
                          <span>{(file.fileSize / 1024).toFixed(1)} KB</span>
                          <span>•</span>
                          <span>{file.chunks} CHUNKS</span>
                          <span>•</span>
                          <span className={file.status === 'processed' ? 'text-emerald-500' : 'text-red-500'}>
                            {file.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800">
                        <Download size={16} />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => handleDeleteFile(file.id, uploadedFiles)}
                        className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-red-950/30"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stats Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900 border-slate-800 shadow-xl sticky top-24">
              <CardHeader className="border-b border-slate-800 pb-4">
                <CardTitle className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Server size={16} className="text-indigo-500" /> System Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                
                {/* Storage Meter */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Storage Usage</span>
                    <span className="text-white font-mono">
                      {((uploadedFiles.reduce((acc, f) => acc + f.fileSize, 0) / 1024 / 1024) / config.MAX_FILE_UPLOAD_STORAGE_MB * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={(uploadedFiles.reduce((acc, f) => acc + f.fileSize, 0) / 1024 / 1024) / config.MAX_FILE_UPLOAD_STORAGE_MB * 100} className="h-1.5 bg-slate-950" />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>{(uploadedFiles.reduce((acc, f) => acc + f.fileSize, 0) / 1024 / 1024).toFixed(2)} MB Used</span>
                    <span>{config.MAX_FILE_UPLOAD_STORAGE_MB} MB Limit</span>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase">Files</div>
                    <div className="text-xl font-bold text-white mt-1">{uploadedFiles.length}</div>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase">Vector Chunks</div>
                    <div className="text-xl font-bold text-white mt-1">{uploadedFiles.reduce((acc, f) => acc + f.chunks, 0)}</div>
                  </div>
                </div>

                {/* Status List */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Processing Status</span>
                      <span className="text-emerald-400 font-medium">Healthy</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Last Ingestion</span>
                      <span className="text-white font-mono">{uploadedFiles.length > 0 ? 'Just now' : '--'}</span>
                   </div>
                </div>

              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </BusinessLayout>
  );
}