'use client';

import Link from 'next/link';
import { Developer } from '@/types/developer';

interface DeveloperCardProps {
  developer: Developer;
  onEdit?: (developer: Developer) => void;
  onDelete?: (id: string) => void;
}

export default function DeveloperCard({ developer, onEdit, onDelete }: DeveloperCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-4">
        {developer.avatar ? (
          <img
            src={developer.avatar}
            alt={developer.name}
            className="w-16 h-16 rounded-full mr-4 object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-300 mr-4 flex items-center justify-center">
            <span className="text-gray-600 font-semibold text-xl">
              {developer.name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{developer.name}</h3>
          <p className="text-gray-600">{developer.location}</p>
        </div>
      </div>
      
      <p className="text-gray-700 mb-4 line-clamp-3">{developer.bio}</p>
      
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-600 mb-2">Skills:</h4>
        <div className="flex flex-wrap gap-2">
          {developer.skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {developer.skills.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{developer.skills.length - 4} more
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <Link
          href={`/developer/${developer.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm"
        >
          View Profile
        </Link>
        
        <div className="flex space-x-2">
          {onEdit && (
            <button
              onClick={() => onEdit(developer)}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
            >
              Edit
            </button>
          )}
          
          {onDelete && (
            <button
              onClick={() => onDelete(developer.id)}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
