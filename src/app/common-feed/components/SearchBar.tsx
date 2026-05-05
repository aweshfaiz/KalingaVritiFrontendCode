// src/app/common-feed/components/SearchBar.tsx
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Loader2, BadgeCheck, X, UserPlus, UserCheck, Clock, UserMinus } from 'lucide-react';
import { getInitials } from '@/lib/utils/profile';
import { sendConnectionRequest, withdrawRequest, getConnectionStatus } from '@/lib/actions/connections';
import type { SearchResult } from '@/lib/data/search';

interface SearchBarProps {
    searchAction: (query: string) => Promise<{ users: SearchResult[]; totalCount: number }>;
    currentUserId?: string;
}

type ConnectionStatus = 'none' | 'pending_sent' | 'pending_received' | 'accepted' | 'loading';

interface ResultWithStatus extends SearchResult {
    connectionStatus: ConnectionStatus;
}

export default function SearchBar({ searchAction, currentUserId }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<ResultWithStatus[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [totalCount, setTotalCount] = useState(0);
    const [loadingConnections, setLoadingConnections] = useState<Set<string>>(new Set());
    const containerRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Fetch connection status for results
    const fetchConnectionStatuses = useCallback(async (users: SearchResult[]): Promise<ResultWithStatus[]> => {
        if (!currentUserId) {
            return users.map(u => ({ ...u, connectionStatus: 'none' as ConnectionStatus }));
        }

        const resultsWithStatus = await Promise.all(
            users.map(async (user) => {
                if (user.id === currentUserId || user.type === 'organization') {
                    return { ...user, connectionStatus: 'none' as ConnectionStatus };
                }

                try {
                    const state = await getConnectionStatus(user.id);
                    if (state.status === 'accepted') {
                        return { ...user, connectionStatus: 'accepted' as ConnectionStatus };
                    }
                    if (state.status === 'pending' && 'direction' in state) {
                        return {
                            ...user,
                            connectionStatus: state.direction === 'sent' ? 'pending_sent' : 'pending_received' as ConnectionStatus
                        };
                    }
                    return { ...user, connectionStatus: 'none' as ConnectionStatus };
                } catch {
                    return { ...user, connectionStatus: 'none' as ConnectionStatus };
                }
            })
        );

        return resultsWithStatus;
    }, [currentUserId]);

    // Debounced search
    const performSearch = useCallback(async (searchQuery: string) => {
        if (searchQuery.length < 2) {
            setResults([]);
            setTotalCount(0);
            setIsOpen(false);
            return;
        }

        setIsSearching(true);
        try {
            const result = await searchAction(searchQuery);
            const resultsWithStatus = await fetchConnectionStatuses(result.users);
            setResults(resultsWithStatus);
            setTotalCount(result.totalCount);
            setIsOpen(true);
        } catch (error) {
            console.error('[SearchBar] Search error:', error);
            setResults([]);
            setTotalCount(0);
        } finally {
            setIsSearching(false);
        }
    }, [searchAction, fetchConnectionStatuses]);

    // Handle input change with debounce
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            performSearch(value);
        }, 300);
    };

    // Handle connect button click
    const handleConnect = async (userId: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        setLoadingConnections(prev => new Set(prev).add(userId));

        try {
            await sendConnectionRequest({ recipientId: userId });
            setResults(prev => prev.map(r =>
                r.id === userId ? { ...r, connectionStatus: 'pending_sent' as ConnectionStatus } : r
            ));
        } catch (error) {
            console.error('[SearchBar] Connect error:', error);
        } finally {
            setLoadingConnections(prev => {
                const next = new Set(prev);
                next.delete(userId);
                return next;
            });
        }
    };

    // Handle withdraw request
    const handleWithdraw = async (userId: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        setLoadingConnections(prev => new Set(prev).add(userId));

        try {
            await withdrawRequest({ recipientId: userId });
            setResults(prev => prev.map(r =>
                r.id === userId ? { ...r, connectionStatus: 'none' as ConnectionStatus } : r
            ));
        } catch (error) {
            console.error('[SearchBar] Withdraw error:', error);
        } finally {
            setLoadingConnections(prev => {
                const next = new Set(prev);
                next.delete(userId);
                return next;
            });
        }
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    const clearSearch = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
        setTotalCount(0);
    };

    // Render connection button based on status
    const renderConnectionButton = (user: ResultWithStatus) => {
        if (user.type === 'organization' || user.id === currentUserId) {
            return null;
        }

        const isLoading = loadingConnections.has(user.id);

        if (isLoading) {
            return (
                <div className="p-1.5">
                    <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                </div>
            );
        }

        switch (user.connectionStatus) {
            case 'accepted':
                return (
                    <div className="flex items-center gap-1 text-[10px] font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        <UserCheck className="w-3 h-3" />
                        Connected
                    </div>
                );
            case 'pending_sent':
                return (
                    <button
                        onClick={(e) => handleWithdraw(user.id, e)}
                        className="flex items-center gap-1 text-[10px] font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full hover:bg-amber-100 transition-colors"
                        title="Withdraw request"
                    >
                        <Clock className="w-3 h-3" />
                        Pending
                    </button>
                );
            case 'pending_received':
                return (
                    <div className="flex items-center gap-1 text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                        <UserPlus className="w-3 h-3" />
                        Respond
                    </div>
                );
            default:
                return (
                    <button
                        onClick={(e) => handleConnect(user.id, e)}
                        className="flex items-center gap-1 text-[10px] font-medium text-[#8B1E1E] bg-red-50 px-2 py-1 rounded-full hover:bg-red-100 transition-colors"
                    >
                        <UserPlus className="w-3 h-3" />
                        Connect
                    </button>
                );
        }
    };

    return (
        <div ref={containerRef} className="relative flex-1 max-w-xl">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => results.length > 0 && setIsOpen(true)}
                    placeholder="Search dancers, gurus, events..."
                    className="w-full bg-gray-50 border-none rounded-full py-2.5 pl-10 pr-10 text-sm text-gray-700 placeholder-gray-400 focus:ring-1 focus:ring-[#8B1E1E] focus:bg-white transition-all"
                />
                {isSearching ? (
                    <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-spin" />
                ) : query.length > 0 ? (
                    <button
                        onClick={clearSearch}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <X className="w-4 h-4" />
                    </button>
                ) : null}
            </div>

            {/* Search Results Dropdown */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 max-h-[400px] overflow-y-auto">
                    {results.length === 0 ? (
                        <div className="p-4 text-center text-sm text-gray-500">
                            No results found for &quot;{query}&quot;
                        </div>
                    ) : (
                        <>
                            <div className="px-4 py-2 border-b border-gray-100 bg-gray-50">
                                <span className="text-xs text-gray-500 font-medium">
                                    {totalCount} result{totalCount !== 1 ? 's' : ''} found
                                </span>
                            </div>
                            <ul>
                                {results.map((user) => (
                                    <li key={user.id}>
                                        <div className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors">
                                            <Link
                                                href={`/u/${user.id}`}
                                                onClick={() => setIsOpen(false)}
                                                className="flex items-center gap-3 flex-1 min-w-0"
                                            >
                                                {/* Avatar */}
                                                <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center flex-shrink-0">
                                                    {user.avatarUrl ? (
                                                        <Image
                                                            src={user.avatarUrl}
                                                            alt={user.displayName}
                                                            width={40}
                                                            height={40}
                                                            unoptimized
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="text-amber-800 font-bold text-sm">
                                                            {getInitials(user.displayName)}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Info */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-sm font-semibold text-gray-900 truncate">
                                                            {user.displayName}
                                                        </span>
                                                        {user.isVerified && (
                                                            <BadgeCheck className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                                        )}
                                                    </div>
                                                    {user.location && (
                                                        <p className="text-xs text-gray-500 truncate">
                                                            {user.location}
                                                        </p>
                                                    )}
                                                </div>
                                            </Link>

                                            {/* Connect Button */}
                                            {currentUserId && renderConnectionButton(user)}

                                            {/* Type Badge */}
                                            <span className="text-[10px] font-medium text-gray-400 uppercase bg-gray-100 px-2 py-0.5 rounded flex-shrink-0">
                                                {user.type}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
