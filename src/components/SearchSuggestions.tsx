"use client";

import Link from "next/link";
import type { SearchSuggestion } from "@/types";

interface SearchSuggestionsProps {
  suggestions: SearchSuggestion[];
  query: string;
  isLoading: boolean;
  onSelect: (suggestion: SearchSuggestion) => void;
}

export default function SearchSuggestions({
  suggestions,
  query,
  isLoading,
  onSelect,
}: SearchSuggestionsProps) {
  if (isLoading) {
    return (
      <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg z-50 border border-gray-200">
        <div className="px-4 py-3 flex items-center justify-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
          <span className="ml-2 text-gray-500 text-sm">Searching...</span>
        </div>
      </div>
    );
  }

  if (suggestions.length === 0 || !query.trim()) {
    return null;
  }

  const highlightText = (text: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase()
        ? <mark key={i} className="bg-yellow-100 text-yellow-900 px-0.5 rounded">{part}</mark>
        : part
    );
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg z-50 border border-gray-200 max-h-80 overflow-y-auto">
      <div className="p-1">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.id}
            onClick={() => onSelect(suggestion)}
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-50 transition-colors"
          >
            <div className="font-medium text-gray-900">{highlightText(suggestion.name)}</div>
            {suggestion.brand && (
              <div className="text-sm text-gray-500">{suggestion.brand}</div>
            )}
            {suggestion.category && (
              <div className="text-xs text-gray-400">
                {suggestion.category} {suggestion.subcategory && `> ${suggestion.subcategory}`}
              </div>
            )}
          </button>
        ))}
        <Link
          href={`/search?q=${encodeURIComponent(query)}`}
          className="block w-full px-3 py-2 text-sm text-blue-600 hover:bg-gray-50 rounded transition-colors text-center"
          onClick={() => onSelect({ id: 'view-all', name: query, type: 'view-all' })}
        >
          View all results for "{query}"
        </Link>
      </div>
    </div>
  );
}
