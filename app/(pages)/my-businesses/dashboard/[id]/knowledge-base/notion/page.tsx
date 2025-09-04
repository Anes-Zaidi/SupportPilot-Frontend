"use client";

import React, { useState } from 'react';
import { FileText, Plus, RefreshCw, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function NotionPage() {
  const [notionPages, setNotionPages] = useState<Array<{id: string, title: string, url: string, lastSync: string}>>([]);
  const [newPage, setNewPage] = useState({ title: '', url: '' });
  const [showForm, setShowForm] = useState(false);

  const handleAddPage = () => {
    if (newPage.title.trim() && newPage.url.trim()) {
      setNotionPages(prev => [...prev, {
        id: Date.now().toString(),
        title: newPage.title,
        url: newPage.url,
        lastSync: 'Never'
      }]);
      setNewPage({ title: '', url: '' });
      setShowForm(false);
    }
  };

  const handleDeletePage = (id: string) => {
    setNotionPages(prev => prev.filter(page => page.id !== id));
  };

  const handleSyncPage = (id: string) => {
    setNotionPages(prev => prev.map(page => 
      page.id === id 
        ? { ...page, lastSync: new Date().toLocaleDateString() }
        : page
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Notion Integration</h2>
          <p className="text-gray-600">Sync content from your Notion pages</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Notion Page
        </Button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Title
              </label>
              <Input
                type="text"
                value={newPage.title}
                onChange={(e) => setNewPage(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter page title..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notion Page URL
              </label>
              <Input
                type="url"
                value={newPage.url}
                onChange={(e) => setNewPage(prev => ({ ...prev, url: e.target.value }))}
                placeholder="https://notion.so/..."
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddPage}>
                Add Page
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Notion Pages List */}
      {notionPages.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium mb-2">No Notion pages connected yet</p>
          <p className="text-sm">Connect your first Notion page to start syncing content</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notionPages.map((page) => (
            <div key={page.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{page.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    <a 
                      href={page.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                    >
                      View in Notion
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSyncPage(page.id)}
                    title="Sync page content"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeletePage(page.id)}
                    title="Remove page"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="text-xs text-gray-500">
                Last synced: {page.lastSync}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
