'use client';

import {
    useCallback,
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface DropdownMenuItem {
    id: string;
    label: string;
    icon?: LucideIcon;
    onClick?: () => Promise<void> | void;
    href?: string;
    loading?: boolean;
    disabled?: boolean;
    danger?: boolean;
}

interface DropdownMenuProps {
    items: DropdownMenuItem[];
    triggerLabel: string;
    triggerIcon?: LucideIcon;
    buttonClassName?: string;
    menuClassName?: string;
    align?: 'left' | 'right';
    menuWidthClassName?: string;
    disabled?: boolean;
}

export default function DropdownMenu({
    items,
    triggerLabel,
    triggerIcon: TriggerIcon,
    buttonClassName = '',
    menuClassName = '',
    align = 'right',
    menuWidthClassName = 'w-[220px]',
    disabled = false,
}: DropdownMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<Array<HTMLButtonElement | HTMLAnchorElement | null>>([]);
    const [menuStyles, setMenuStyles] = useState<CSSProperties>({});

    const closeMenu = useCallback(() => {
        setIsOpen(false);
        requestAnimationFrame(() => triggerRef.current?.focus());
    }, []);

    const isItemDisabled = useCallback((item: DropdownMenuItem) => {
        return Boolean(item.disabled || item.loading);
    }, []);

    const enabledIndices = useMemo(() => {
        return items
            .map((item, index) => (isItemDisabled(item) ? null : index))
            .filter((index): index is number => index !== null);
    }, [items, isItemDisabled]);

    const focusItemByIndex = useCallback((index: number) => {
        const element = itemRefs.current[index];
        if (element) {
            element.focus();
        }
    }, []);

    const focusFirstItem = useCallback(() => {
        if (enabledIndices.length > 0) {
            focusItemByIndex(enabledIndices[0]);
        }
    }, [enabledIndices, focusItemByIndex]);

    const focusLastItem = useCallback(() => {
        if (enabledIndices.length > 0) {
            focusItemByIndex(enabledIndices[enabledIndices.length - 1]);
        }
    }, [enabledIndices, focusItemByIndex]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handlePointerDown = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                menuRef.current &&
                !menuRef.current.contains(target) &&
                triggerRef.current &&
                !triggerRef.current.contains(target)
            ) {
                closeMenu();
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, closeMenu]);

    const updateMenuPosition = useCallback(() => {
        if (!triggerRef.current || !menuRef.current) {
            return;
        }

        const triggerRect = triggerRef.current.getBoundingClientRect();
        const menuRect = menuRef.current.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const padding = 8;

        let left = align === 'right' ? triggerRect.right - menuRect.width : triggerRect.left;
        let top = triggerRect.bottom + 8;

        if (left < padding) {
            left = padding;
        }

        if (left + menuRect.width > viewportWidth - padding) {
            left = Math.max(padding, viewportWidth - padding - menuRect.width);
        }

        if (top + menuRect.height > viewportHeight - padding) {
            top = triggerRect.top - 8 - menuRect.height;
        }

        if (top < padding) {
            top = padding;
        }

        setMenuStyles({ position: 'fixed', top, left, zIndex: 1000 });
    }, [align]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }
        requestAnimationFrame(() => {
            updateMenuPosition();
            focusFirstItem();
        });
    }, [isOpen, focusFirstItem, updateMenuPosition]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handlePositionUpdate = () => {
            updateMenuPosition();
        };

        window.addEventListener('resize', handlePositionUpdate);
        window.addEventListener('scroll', handlePositionUpdate, true);

        return () => {
            window.removeEventListener('resize', handlePositionUpdate);
            window.removeEventListener('scroll', handlePositionUpdate, true);
        };
    }, [isOpen, updateMenuPosition]);

    const handleMenuKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLDivElement>) => {
            if (enabledIndices.length === 0) {
                return;
            }

            const currentIndex = itemRefs.current.findIndex((item) => item === document.activeElement);
            const enabledIndexPosition = enabledIndices.indexOf(currentIndex);

            const moveFocus = (direction: 1 | -1) => {
                const startIndex = enabledIndexPosition === -1 ? 0 : enabledIndexPosition;
                const nextIndex = (startIndex + direction + enabledIndices.length) % enabledIndices.length;
                focusItemByIndex(enabledIndices[nextIndex]);
            };

            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    moveFocus(1);
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    moveFocus(-1);
                    break;
                case 'Home':
                    event.preventDefault();
                    focusFirstItem();
                    break;
                case 'End':
                    event.preventDefault();
                    focusLastItem();
                    break;
                case 'Tab':
                    event.preventDefault();
                    moveFocus(event.shiftKey ? -1 : 1);
                    break;
                default:
                    break;
            }
        },
        [enabledIndices, focusFirstItem, focusLastItem, focusItemByIndex]
    );

    const handleTriggerKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLButtonElement>) => {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                setIsOpen(true);
                requestAnimationFrame(() => focusFirstItem());
            }

            if (event.key === 'ArrowUp') {
                event.preventDefault();
                setIsOpen(true);
                requestAnimationFrame(() => focusLastItem());
            }
        },
        [focusFirstItem, focusLastItem]
    );

    const handleSelect = useCallback(
        async (item: DropdownMenuItem) => {
            closeMenu();
            if (item.onClick) {
                await item.onClick();
            }
        },
        [closeMenu]
    );

    if (items.length === 0) {
        return null;
    }

    return (
        <div className="relative">
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                onKeyDown={handleTriggerKeyDown}
                className={buttonClassName}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={menuId}
                disabled={disabled}
            >
                {TriggerIcon && <TriggerIcon className="h-4 w-4" />}
                <span>{triggerLabel}</span>
            </button>

            {isOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        ref={menuRef}
                        id={menuId}
                        role="menu"
                        aria-orientation="vertical"
                        onKeyDown={handleMenuKeyDown}
                        style={menuStyles}
                        className={`${menuWidthClassName} rounded-xl border border-gray-200 bg-white py-1 shadow-lg ${menuClassName}`.trim()}
                    >
                        {items.map((item, index) => {
                            const Icon = item.loading ? Loader2 : item.icon;
                            const disabledItem = isItemDisabled(item);
                            const baseClass = `flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${item.danger
                                ? 'text-red-600 hover:bg-red-50'
                                : 'text-gray-700 hover:bg-gray-50'
                                } ${disabledItem ? 'cursor-not-allowed opacity-60' : ''}`;

                            if (item.href) {
                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        role="menuitem"
                                        onClick={() => closeMenu()}
                                        className={baseClass}
                                        tabIndex={-1}
                                        ref={(node) => {
                                            itemRefs.current[index] = node;
                                        }}
                                    >
                                        {Icon && <Icon className={`h-4 w-4 ${item.loading ? 'animate-spin' : ''}`} />}
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            }

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                        void handleSelect(item);
                                    }}
                                    disabled={disabledItem}
                                    className={baseClass}
                                    tabIndex={-1}
                                    ref={(node) => {
                                        itemRefs.current[index] = node;
                                    }}
                                >
                                    {Icon && <Icon className={`h-4 w-4 ${item.loading ? 'animate-spin' : ''}`} />}
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>,
                    document.body
                )}
        </div>
    );
}
