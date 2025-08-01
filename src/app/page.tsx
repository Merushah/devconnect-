'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DeveloperCard from '@/components/DeveloperCard';
import AddDeveloperForm from '@/components/AddDeveloperForm';
import EditDeveloperForm from '@/components/EditDeveloperForm';
import { Developer } from '@/types/developer';

export default function Home() {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDeveloper, setEditingDeveloper] = useState<Developer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDevelopers();
  }, []);

  const fetchDevelopers = async () => {
    try {
      const response = await fetch('/api/developers');
      const data = await response.json();
      setDevelopers(data);
    } catch (error) {
      console.error('Error fetching developers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDeveloper = async (newDeveloper: Omit<Developer, 'id'>) => {
    try {
      const response = await fetch('/api/developers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newDeveloper),
      });
      
      if (response.ok) {
        const addedDeveloper = await response.json();
        setDevelopers(prev => [...prev, addedDeveloper]);
        setShowAddForm(false);
      }
    } catch (error) {
      console.error('Error adding developer:', error);
    }
  };

  const handleEditDeveloper = async (id: string, updatedDeveloper: Omit<Developer, 'id'>) => {
    try {
      const response = await fetch(`/api/developers?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedDeveloper),
      });
      
      if (response.ok) {
        const updated = await response.json();
        setDevelopers(prev => prev.map(dev => dev.id === id ? updated : dev));
        setEditingDeveloper(null);
      }
    } catch (error) {
      console.error('Error updating developer:', error);
    }
  };

  const handleDeleteDeveloper = async (id: string) => {
    if (confirm('Are you sure you want to delete this developer?')) {
      try {
        const response = await fetch(`/api/developers?id=${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          setDevelopers(prev => prev.filter(dev => dev.id !== id));
        }
      } catch (error) {
        console.error('Error deleting developer:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading developers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Developer Directory</h1>
          <p className="text-gray-600 mt-2">
            Discover talented developers and their amazing work
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add Developer
        </button>
      </div>

      {developers.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No developers found</h3>
          <p className="text-gray-600 mb-4">Be the first to add a developer to the directory!</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add First Developer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developers.map((developer) => (
            <DeveloperCard
              key={developer.id}
              developer={developer}
              onEdit={(dev) => setEditingDeveloper(dev)}
              onDelete={handleDeleteDeveloper}
            />
          ))}
        </div>
      )}

      {showAddForm && (
        <AddDeveloperForm
          onAdd={handleAddDeveloper}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {editingDeveloper && (
        <EditDeveloperForm
          developer={editingDeveloper}
          onUpdate={handleEditDeveloper}
          onCancel={() => setEditingDeveloper(null)}
        />
      )}
    </div>
  );
}
