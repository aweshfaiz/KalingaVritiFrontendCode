'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Send, Loader2, Heart, MoreHorizontal, MessageCircle, Reply } from 'lucide-react';
import { createComment, deleteComment, resolveMentionUsers, toggleCommentLike } from '@/lib/actions/posts';
import { getInitials } from '@/lib/utils/profile';

// Simple relative time helper
function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
}

interface CommentAuthor {
    id: string;
    displayName: string;
    avatarUrl: string | null;
}

export interface CommentItem {
    id: string;
    content: string;
    createdAt: string;
    parentId: string | null;
    likeCount: number;
    isLiked: boolean;
    author: CommentAuthor;
}

interface CommentSectionProps {
    postId: string;
    initialComments: CommentItem[];
    currentUser?: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
    } | null;
    onCommentAdded?: (commentCount?: number) => void;
    highlightCommentId?: string | null;
}

const MAX_MENTION_WORDS = 3;

function parseMentionAt(text: string, atIndex: number) {
    const prevChar = atIndex > 0 ? text[atIndex - 1] : '';
    if (prevChar && !/\s/.test(prevChar)) return null;

    const tokens: string[] = [];
    const tokenEnds: number[] = [];
    let current = '';
    let i = atIndex + 1;
    let lastCharIndex = -1;

    while (i < text.length) {
        const char = text[i];
        if (/[a-zA-Z0-9._-]/.test(char)) {
            current += char;
            lastCharIndex = i;
            i += 1;
            continue;
        }

        if (char === ' ') {
            if (!current) break;
            tokens.push(current);
            tokenEnds.push(lastCharIndex);
            current = '';
            if (tokens.length >= MAX_MENTION_WORDS) break;
            i += 1;
            continue;
        }

        break;
    }

    if (current) {
        tokens.push(current);
        tokenEnds.push(lastCharIndex);
    }

    if (tokens.length === 0) return null;

    return { tokens, tokenEnds };
}

function extractMentionNames(contents: string[]): string[] {
    const names = new Set<string>();
    contents.forEach(text => {
        let index = 0;
        while (index < text.length) {
            const atIndex = text.indexOf('@', index);
            if (atIndex === -1) break;
            const parsed = parseMentionAt(text, atIndex);
            if (parsed) {
                for (let i = 1; i <= parsed.tokens.length; i += 1) {
                    names.add(parsed.tokens.slice(0, i).join(' '));
                }
            }
            index = atIndex + 1;
            if (names.size >= 20) break;
        }
    });
    return Array.from(names).slice(0, 20);
}

function buildMentionMap(users: { id: string; displayName: string }[]) {
    return users.reduce<Record<string, { id: string; displayName: string }>>((acc, user) => {
        acc[user.displayName.toLowerCase()] = user;
        acc[normalizeMentionKey(user.displayName)] = user;
        return acc;
    }, {});
}

function renderCommentText(
    text: string,
    mentionMap: Record<string, { id: string; displayName: string }>
) {
    const parts: Array<string | { type: 'mention'; label: string; id?: string }> = [];
    let index = 0;

    while (index < text.length) {
        const atIndex = text.indexOf('@', index);
        if (atIndex === -1) {
            parts.push(text.slice(index));
            break;
        }

        const parsed = parseMentionAt(text, atIndex);
        if (!parsed) {
            parts.push(text.slice(index, atIndex + 1));
            index = atIndex + 1;
            continue;
        }

        if (atIndex > index) {
            parts.push(text.slice(index, atIndex));
        }

        let matchedLength = 0;
        let resolvedUser: { id: string; displayName: string } | undefined;
        for (let i = parsed.tokens.length; i >= 1; i -= 1) {
            const rawKey = parsed.tokens.slice(0, i).join(' ').toLowerCase();
            const normalizedKey = normalizeMentionKey(rawKey);
            const resolved = mentionMap[rawKey] || mentionMap[normalizedKey];
            if (resolved) {
                matchedLength = i;
                resolvedUser = resolved;
                break;
            }
        }

        const labelTokens = parsed.tokens.slice(0, matchedLength || 1);
        const label = labelTokens.join(' ');
        const endIndex = parsed.tokenEnds[labelTokens.length - 1] + 1;
        parts.push({ type: 'mention', label, id: resolvedUser?.id });
        index = endIndex;
    }

    if (parts.length === 0) return text;

    return parts.map((part, partIndex) => {
        if (typeof part === 'string') {
            return <React.Fragment key={`text-${partIndex}`}>{part}</React.Fragment>;
        }
        if (part.id) {
            return (
                <Link
                    key={`mention-${partIndex}`}
                    href={`/u/${part.id}`}
                    className="text-[#8B1E1E] font-semibold hover:underline"
                >
                    @{part.label}
                </Link>
            );
        }
        return (
            <span key={`mention-${partIndex}`} className="text-[#8B1E1E] font-semibold">
                @{part.label}
            </span>
        );
    });
}

function getMentionQuery(text: string, caretIndex: number): string {
    const atIndex = text.lastIndexOf('@', caretIndex - 1);
    if (atIndex === -1) return '';
    const parsed = parseMentionAt(text, atIndex);
    if (!parsed) return '';
    if (caretIndex <= atIndex + 1) return '';
    const raw = text.slice(atIndex + 1, caretIndex);
    return raw.trim();
}

function normalizeMentionKey(value: string): string {
    return value
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9._-]+/g, ' ')
        .trim();
}

function extractMentionUserIds(text: string, mentionMap: Record<string, { id: string; displayName: string }>) {
    const ids = new Set<string>();
    let index = 0;

    while (index < text.length) {
        const atIndex = text.indexOf('@', index);
        if (atIndex === -1) break;
        const parsed = parseMentionAt(text, atIndex);
        if (!parsed) {
            index = atIndex + 1;
            continue;
        }

        let resolved: { id: string } | undefined;
        for (let i = parsed.tokens.length; i >= 1; i -= 1) {
            const key = parsed.tokens.slice(0, i).join(' ').toLowerCase();
            resolved = mentionMap[key] || mentionMap[normalizeMentionKey(key)];
            if (resolved) break;
        }

        if (resolved?.id) {
            ids.add(resolved.id);
        }

        index = parsed.tokenEnds[parsed.tokenEnds.length - 1] + 1;
    }

    return Array.from(ids);
}

function applyMentionInsert(text: string, displayName: string, caretIndex: number) {
    const atIndex = text.lastIndexOf('@', caretIndex - 1);
    if (atIndex === -1) {
        const inserted = `${text}@${displayName} `;
        return { text: inserted, caret: inserted.length };
    }

    const parsed = parseMentionAt(text, atIndex);
    if (!parsed) {
        const inserted = `${text.slice(0, caretIndex)}@${displayName} ${text.slice(caretIndex)}`;
        const caret = atIndex + displayName.length + 2;
        return { text: inserted, caret };
    }

    const endIndex = parsed.tokenEnds[parsed.tokenEnds.length - 1] + 1;
    const before = text.slice(0, atIndex);
    const after = text.slice(endIndex);
    const inserted = `${before}@${displayName} ${after.startsWith(' ') ? after.slice(1) : after}`;
    const caret = (before + `@${displayName} `).length;
    return { text: inserted, caret };
}

export default function CommentSection({
    postId,
    initialComments,
    currentUser,
    onCommentAdded,
    highlightCommentId = null
}: CommentSectionProps) {
    const [comments, setComments] = useState<CommentItem[]>(initialComments);
    const [commentText, setCommentText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [replyToId, setReplyToId] = useState<string | null>(null);
    const [commentMenuId, setCommentMenuId] = useState<string | null>(null);
    const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [mentionMap, setMentionMap] = useState<Record<string, { id: string; displayName: string }>>({});
    const [mentionQuery, setMentionQuery] = useState('');
    const [mentionSuggestions, setMentionSuggestions] = useState<Array<{ id: string; displayName: string; avatarUrl: string | null; isVerified: boolean }>>([]);
    const [mentionOpen, setMentionOpen] = useState(false);
    const [mentionIndex, setMentionIndex] = useState(0);
    const mentionDebounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Realtime subscription removed - no Supabase

    // Update local state if props change (e.g. revalidation)
    useEffect(() => {
        setComments(initialComments);
    }, [initialComments]);

    useEffect(() => {
        if (!highlightCommentId) return;
        const target = document.getElementById(`comment-${highlightCommentId}`);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [highlightCommentId, comments]);

    useEffect(() => {
        const names = extractMentionNames(comments.map(c => c.content));
        if (names.length === 0) {
            setMentionMap({});
            return;
        }

        let cancelled = false;
        const loadMentions = async () => {
            const result = await resolveMentionUsers({ names });
            if (cancelled) return;
            if (result?.data?.users) {
                setMentionMap(buildMentionMap(result.data.users));
            }
        };

        void loadMentions();
        return () => {
            cancelled = true;
        };
    }, [comments]);

    useEffect(() => {
        if (mentionDebounceRef.current) {
            clearTimeout(mentionDebounceRef.current);
        }

        if (!mentionQuery) {
            setMentionSuggestions([]);
            setMentionOpen(false);
            return;
        }

        mentionDebounceRef.current = setTimeout(async () => {
            const result = await resolveMentionUsers({ query: mentionQuery });
            if (result?.data?.users) {
                setMentionSuggestions(result.data.users as Array<{ id: string; displayName: string; avatarUrl: string | null; isVerified: boolean }>);
                setMentionMap(prev => ({
                    ...prev,
                    ...buildMentionMap(result.data.users as Array<{ id: string; displayName: string }>),
                }));
                setMentionOpen(result.data.users.length > 0);
                setMentionIndex(0);
            } else {
                setMentionSuggestions([]);
                setMentionOpen(false);
            }
        }, 200);
    }, [mentionQuery]);

    const handleSubmit = async () => {
        const text = commentText.trim();
        if (!text || isSubmitting) return;

        setIsSubmitting(true);
        try {
            const mentionUserIds = extractMentionUserIds(text, mentionMap);
            const result = await createComment({
                postId,
                content: text,
                parentId: replyToId || undefined,
                mentionUserIds,
            });

            if (result.error) {
                throw new Error(result.error.message);
            }

            if (result?.data?.commentId) {
                // Optimistic update
                const newComment: CommentItem = {
                    id: result.data.commentId,
                    content: text,
                    createdAt: new Date().toISOString(),
                    parentId: replyToId,
                    likeCount: 0,
                    isLiked: false,
                    author: currentUser || { id: 'me', displayName: 'Me', avatarUrl: null }
                };

                setComments(prev => [...prev, newComment]);
                setCommentText('');
                setReplyToId(null);
                setMentionQuery('');
                setMentionSuggestions([]);
                setMentionOpen(false);

                // Pass server-returned commentCount to parent
                onCommentAdded?.(result.data.commentCount);
            }
        } catch (error) {
            console.error('Failed to comment', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLike = async (commentId: string, currentLiked: boolean) => {
        // Optimistic toggle
        setComments(prev => prev.map(c => {
            if (c.id === commentId) {
                return {
                    ...c,
                    isLiked: !currentLiked,
                    likeCount: Math.max(0, currentLiked ? c.likeCount - 1 : c.likeCount + 1)
                };
            }
            return c;
        }));

        try {
            const result = await toggleCommentLike({ commentId });
            if (result.error) {
                throw new Error(result.error.message);
            }
            if (result.data) {
                setComments(prev => prev.map(c => {
                    if (c.id === commentId) {
                        return {
                            ...c,
                            isLiked: result.data.isLiked,
                            likeCount: result.data.likeCount
                        };
                    }
                    return c;
                }));
            }
        } catch (error) {
            // Revert on error
            setComments(prev => prev.map(c => {
                if (c.id === commentId) {
                    return {
                        ...c,
                        isLiked: currentLiked,
                        likeCount: currentLiked ? c.likeCount : c.likeCount // Restore
                    };
                }
                return c;
            }));
        }
    };

    const handleDelete = async (commentId: string) => {
        if (deletingCommentId) return;
        setDeletingCommentId(commentId);
        try {
            const result = await deleteComment({ commentId });
            if (result.error) {
                throw new Error(result.error.message);
            }
            setComments(prev => prev.filter(c => c.id !== commentId && c.parentId !== commentId));
            onCommentAdded?.(result.data.commentCount);
        } catch (error) {
            console.error('Failed to delete comment', error);
        } finally {
            setDeletingCommentId(null);
            setCommentMenuId(null);
        }
    };

    // Organized comments (Root -> Reply)
    const rootComments = comments.filter(c => !c.parentId);
    const getReplies = (parentId: string) => comments.filter(c => c.parentId === parentId);

    const renderComment = (comment: CommentItem, isReply = false) => (
        <div
            key={comment.id}
            id={`comment-${comment.id}`}
            className={`flex gap-3 ${isReply ? 'mt-3 ml-10' : 'mt-4'} ${comment.id === highlightCommentId ? 'ring-2 ring-[#8B1E1E]/40 rounded-2xl p-2 bg-[#8B1E1E]/5' : ''}`}
        >
            <Link href={`/u/${comment.author.id}`} className="shrink-0">
                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                    {comment.author.avatarUrl ? (
                        <Image src={comment.author.avatarUrl} alt={comment.author.displayName} width={32} height={32} className="object-cover w-full h-full" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-800 text-[10px] font-bold">
                            {getInitials(comment.author.displayName)}
                        </div>
                    )}
                </div>
            </Link>
            <div className="flex-1">
                <div className="bg-gray-50 rounded-2xl px-4 py-2 inline-block min-w-[200px] relative">
                    <div className="flex justify-between items-baseline gap-2">
                        <Link href={`/u/${comment.author.id}`} className="text-xs font-bold text-gray-900 hover:underline">
                            {comment.author.displayName}
                        </Link>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500">{formatRelativeTime(comment.createdAt)}</span>
                            {currentUser?.id === comment.author.id && (
                                <div className="relative">
                                    <button
                                        onClick={() => setCommentMenuId((prev) => prev === comment.id ? null : comment.id)}
                                        className="text-gray-400 hover:text-gray-600"
                                    >
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                    {commentMenuId === comment.id && (
                                        <div className="absolute right-0 top-5 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-[120px] z-10">
                                            <button
                                                onClick={() => handleDelete(comment.id)}
                                                disabled={deletingCommentId === comment.id}
                                                className="w-full px-3 py-1.5 text-left text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                                            >
                                                {deletingCommentId === comment.id ? (
                                                    <Loader2 className="w-3 h-3 animate-spin" />
                                                ) : (
                                                    <span className="w-3 h-3">✕</span>
                                                )}
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    <p className="text-sm text-gray-800 mt-1">{renderCommentText(comment.content, mentionMap)}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 mt-1 ml-2">
                    <button
                        onClick={() => handleLike(comment.id, comment.isLiked)}
                        className={`text-xs font-medium flex items-center gap-1 ${comment.isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'}`}
                    >
                        {comment.isLiked ? 'Liked' : 'Like'}
                        {comment.likeCount > 0 && <span className="bg-gray-100 px-1.5 rounded-full text-[10px]">{comment.likeCount}</span>}
                    </button>
                    {!isReply && (
                        <button
                            onClick={() => {
                                setReplyToId(comment.id);
                                inputRef.current?.focus();
                            }}
                            className="text-xs font-medium text-gray-500 hover:text-blue-600 flex items-center gap-1"
                        >
                            Reply
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="pt-4 border-t border-gray-100">
            {/* Input */}
            <div className="flex gap-3 mb-6">
                <div className="w-8 h-8 bg-gray-200 rounded-full shrink-0 overflow-hidden">
                    {/* Current User Avatar Placeholder - assume auth user */}
                    {currentUser?.avatarUrl ? (
                        <Image src={currentUser.avatarUrl} alt="Me" width={32} height={32} className="object-cover w-full h-full" />
                    ) : (
                        <div className="w-full h-full bg-gray-300" />
                    )}
                </div>
                <div className="flex-1 relative">
                    {replyToId && (
                        <div className="pb-2 flex items-center justify-between text-xs text-blue-600">
                            <span>Replying to {comments.find(c => c.id === replyToId)?.author.displayName}...</span>
                            <button onClick={() => setReplyToId(null)} className="hover:text-blue-800"><XIcon /></button>
                        </div>
                    )}
                    <input
                        ref={inputRef}
                        type="text"
                        value={commentText}
                        onChange={(e) => {
                            const value = e.target.value;
                            setCommentText(value);
                            const query = getMentionQuery(value, e.target.selectionStart ?? value.length);
                            setMentionQuery(query);
                        }}
                        onKeyDown={(e) => {
                            if (mentionOpen) {
                                if (e.key === 'ArrowDown') {
                                    e.preventDefault();
                                    setMentionIndex((prev) => Math.min(prev + 1, mentionSuggestions.length - 1));
                                    return;
                                }
                                if (e.key === 'ArrowUp') {
                                    e.preventDefault();
                                    setMentionIndex((prev) => Math.max(prev - 1, 0));
                                    return;
                                }
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    const selected = mentionSuggestions[mentionIndex];
                                    if (selected) {
                                        const currentValue = e.currentTarget.value;
                                        const caretIndex = e.currentTarget.selectionStart ?? currentValue.length;
                                        const inserted = applyMentionInsert(currentValue, selected.displayName, caretIndex);
                                        setCommentText(inserted.text);
                                        setMentionQuery('');
                                        setMentionSuggestions([]);
                                        setMentionOpen(false);
                                        requestAnimationFrame(() => {
                                            inputRef.current?.setSelectionRange(inserted.caret, inserted.caret);
                                        });
                                    }
                                    return;
                                }
                                if (e.key === 'Escape') {
                                    setMentionOpen(false);
                                    return;
                                }
                            }

                            if (e.key === 'Enter' && !e.shiftKey) {
                                handleSubmit();
                            }
                        }}
                        disabled={isSubmitting}
                        placeholder={replyToId ? "Write a reply..." : "Write a comment..."}
                        className="w-full bg-gray-50 rounded-2xl pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E1E] transition-shadow"
                    />
                    {mentionOpen && mentionSuggestions.length > 0 && (
                        <div className="absolute left-0 right-10 top-full mt-2 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-20">
                            {mentionSuggestions.map((suggestion, index) => (
                                <button
                                    key={suggestion.id}
                                    type="button"
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => {
                                        const inserted = applyMentionInsert(commentText, suggestion.displayName, inputRef.current?.selectionStart ?? commentText.length);
                                        setCommentText(inserted.text);
                                        setMentionQuery('');
                                        setMentionSuggestions([]);
                                        setMentionOpen(false);
                                        requestAnimationFrame(() => {
                                            inputRef.current?.setSelectionRange(inserted.caret, inserted.caret);
                                        });
                                    }}
                                    className={`w-full text-left px-3 py-2 flex items-center gap-2 text-sm ${index === mentionIndex ? 'bg-amber-50' : 'bg-white hover:bg-amber-50'}`}
                                >
                                    <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-[10px] font-bold overflow-hidden">
                                        {suggestion.avatarUrl ? (
                                            <Image src={suggestion.avatarUrl} alt={suggestion.displayName} width={28} height={28} className="w-full h-full object-cover" />
                                        ) : (
                                            getInitials(suggestion.displayName)
                                        )}
                                    </span>
                                    <span className="flex-1 truncate">{suggestion.displayName}</span>
                                    {suggestion.isVerified && <span className="text-[10px] text-blue-600">Verified</span>}
                                </button>
                            ))}
                        </div>
                    )}
                    <button
                        onClick={handleSubmit}
                        disabled={!commentText.trim() || isSubmitting}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-[#8B1E1E] disabled:opacity-50"
                    >
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            {/* Comments List */}
            <div className="space-y-1">
                {rootComments.map(comment => (
                    <div key={comment.id}>
                        {renderComment(comment)}
                        {/* Replies */}
                        <div className="space-y-1">
                            {getReplies(comment.id).map(reply => renderComment(reply, true))}
                        </div>
                    </div>
                ))}

                {comments.length === 0 && (
                    <p className="text-center text-gray-400 text-sm py-4">No comments yet. Be the first to share your thoughts!</p>
                )}
            </div>
        </div>
    );
}

function XIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" /><path d="m6 6 18 18" />
        </svg>
    )
}
