'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import NextLink from 'next/link';

interface MenuItemType {
  href: string;
  label: string;
  external?: boolean;
}

interface NavigationLinkProps {
  href: string;
  label: string;
  hasDropdown?: boolean;
  dropdownItems?: MenuItemType[];
}

function NavigationLink({ href, label, hasDropdown = false, dropdownItems = [] }: NavigationLinkProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleDropdownToggle = () => {
    if (hasDropdown) {
      setDropdownOpen(!dropdownOpen);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <div
        className="flex cursor-pointer items-center"
        onClick={handleDropdownToggle}
        onMouseEnter={() => hasDropdown && setDropdownOpen(true)}
        onMouseLeave={() => hasDropdown && setDropdownOpen(false)}
      >
        {hasDropdown ? (
          <button className="flex items-center gap-1 rounded-md px-4 py-2 text-[14px] font-medium leading-10 tracking-tight text-gray-900 transition-colors duration-200 hover:bg-gray-50">
            {label}
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        ) : (
          <NextLink
            href={href}
            className="rounded-md px-4 py-2 text-[14px] font-medium leading-6 tracking-tight text-gray-900 transition-colors duration-200 hover:bg-gray-50"
          >
            {label}
          </NextLink>
        )}
      </div>

      {hasDropdown && (
        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 z-50 mt-2 w-56 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5"
            >
              <div className="py-2">
                {dropdownItems.map((menuItem, idx) => (
                  <DropdownMenuItem
                    key={idx}
                    href={menuItem.href}
                    label={menuItem.label}
                    external={menuItem.external}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

interface DropdownMenuItemProps {
  href: string;
  label: string;
  external?: boolean;
}

function DropdownMenuItem({ href, label, external }: DropdownMenuItemProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  
  return (
    <NextLink
      href={href}
      className="block px-4 py-2 text-sm text-gray-700 transition-colors duration-150 hover:bg-blue-600 hover:text-white"
      {...externalProps}
    >
      {label}
    </NextLink>
  );
}

export default NavigationLink;