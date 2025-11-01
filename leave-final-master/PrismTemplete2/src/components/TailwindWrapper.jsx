import React from "react";

const TailwindWrapper = ({ children }) => {
  return (
    <div
      className="tailwind-workflow-scope"
      style={{
        // Essential utility styles inline to avoid PostCSS conflicts
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
        lineHeight: "1.5",
        fontSize: "14px",
        color: "#374151",
      }}
    >
      <style>{`
        /* Tailwind-like utilities scoped to workflow container */
        .tailwind-workflow-scope .tw-flex { display: flex !important; }
        .tailwind-workflow-scope .tw-grid { display: grid !important; }
        .tailwind-workflow-scope .tw-hidden { display: none !important; }
        .tailwind-workflow-scope .tw-block { display: block !important; }
        .tailwind-workflow-scope .tw-inline-block { display: inline-block !important; }
        
        /* Flexbox utilities */
        .tailwind-workflow-scope .tw-flex-col { flex-direction: column !important; }
        .tailwind-workflow-scope .tw-flex-row { flex-direction: row !important; }
        .tailwind-workflow-scope .tw-items-center { align-items: center !important; }
        .tailwind-workflow-scope .tw-items-start { align-items: flex-start !important; }
        .tailwind-workflow-scope .tw-items-end { align-items: flex-end !important; }
        .tailwind-workflow-scope .tw-justify-center { justify-content: center !important; }
        .tailwind-workflow-scope .tw-justify-between { justify-content: space-between !important; }
        .tailwind-workflow-scope .tw-justify-start { justify-content: flex-start !important; }
        .tailwind-workflow-scope .tw-justify-end { justify-content: flex-end !important; }
        
        /* Width utilities */
        .tailwind-workflow-scope .tw-w-full { width: 100% !important; }
        .tailwind-workflow-scope .tw-w-auto { width: auto !important; }
        .tailwind-workflow-scope .tw-w-1\\/2 { width: 50% !important; }
        .tailwind-workflow-scope .tw-w-1\\/3 { width: 33.333333% !important; }
        .tailwind-workflow-scope .tw-w-2\\/3 { width: 66.666667% !important; }
        .tailwind-workflow-scope .tw-w-1\\/4 { width: 25% !important; }
        .tailwind-workflow-scope .tw-w-3\\/4 { width: 75% !important; }
        
        /* Height utilities */
        .tailwind-workflow-scope .tw-h-full { height: 100% !important; }
        .tailwind-workflow-scope .tw-h-auto { height: auto !important; }
        .tailwind-workflow-scope .tw-h-screen { height: 100vh !important; }
        
        /* Padding utilities */
        .tailwind-workflow-scope .tw-p-0 { padding: 0 !important; }
        .tailwind-workflow-scope .tw-p-1 { padding: 0.25rem !important; }
        .tailwind-workflow-scope .tw-p-2 { padding: 0.5rem !important; }
        .tailwind-workflow-scope .tw-p-3 { padding: 0.75rem !important; }
        .tailwind-workflow-scope .tw-p-4 { padding: 1rem !important; }
        .tailwind-workflow-scope .tw-p-6 { padding: 1.5rem !important; }
        .tailwind-workflow-scope .tw-p-8 { padding: 2rem !important; }
        .tailwind-workflow-scope .tw-px-2 { padding-left: 0.5rem !important; padding-right: 0.5rem !important; }
        .tailwind-workflow-scope .tw-px-3 { padding-left: 0.75rem !important; padding-right: 0.75rem !important; }
        .tailwind-workflow-scope .tw-px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
        .tailwind-workflow-scope .tw-px-6 { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
        .tailwind-workflow-scope .tw-py-1 { padding-top: 0.25rem !important; padding-bottom: 0.25rem !important; }
        .tailwind-workflow-scope .tw-py-2 { padding-top: 0.5rem !important; padding-bottom: 0.5rem !important; }
        .tailwind-workflow-scope .tw-py-3 { padding-top: 0.75rem !important; padding-bottom: 0.75rem !important; }
        .tailwind-workflow-scope .tw-py-4 { padding-top: 1rem !important; padding-bottom: 1rem !important; }
        
        /* Margin utilities */
        .tailwind-workflow-scope .tw-m-0 { margin: 0 !important; }
        .tailwind-workflow-scope .tw-m-1 { margin: 0.25rem !important; }
        .tailwind-workflow-scope .tw-m-2 { margin: 0.5rem !important; }
        .tailwind-workflow-scope .tw-m-3 { margin: 0.75rem !important; }
        .tailwind-workflow-scope .tw-m-4 { margin: 1rem !important; }
        .tailwind-workflow-scope .tw-mx-auto { margin-left: auto !important; margin-right: auto !important; }
        .tailwind-workflow-scope .tw-mb-1 { margin-bottom: 0.25rem !important; }
        .tailwind-workflow-scope .tw-mb-2 { margin-bottom: 0.5rem !important; }
        .tailwind-workflow-scope .tw-mb-3 { margin-bottom: 0.75rem !important; }
        .tailwind-workflow-scope .tw-mb-4 { margin-bottom: 1rem !important; }
        .tailwind-workflow-scope .tw-mb-6 { margin-bottom: 1.5rem !important; }
        .tailwind-workflow-scope .tw-mt-1 { margin-top: 0.25rem !important; }
        .tailwind-workflow-scope .tw-mt-2 { margin-top: 0.5rem !important; }
        .tailwind-workflow-scope .tw-mt-3 { margin-top: 0.75rem !important; }
        .tailwind-workflow-scope .tw-mt-4 { margin-top: 1rem !important; }
        .tailwind-workflow-scope .tw-mt-6 { margin-top: 1.5rem !important; }
        .tailwind-workflow-scope .tw-mr-2 { margin-right: 0.5rem !important; }
        .tailwind-workflow-scope .tw-ml-2 { margin-left: 0.5rem !important; }
        
        /* Background colors */
        .tailwind-workflow-scope .tw-bg-white { background-color: #ffffff !important; }
        .tailwind-workflow-scope .tw-bg-gray-50 { background-color: #f9fafb !important; }
        .tailwind-workflow-scope .tw-bg-gray-100 { background-color: #f3f4f6 !important; }
        .tailwind-workflow-scope .tw-bg-gray-200 { background-color: #e5e7eb !important; }
        .tailwind-workflow-scope .tw-bg-blue-50 { background-color: #eff6ff !important; }
        .tailwind-workflow-scope .tw-bg-blue-500 { background-color: #3b82f6 !important; }
        .tailwind-workflow-scope .tw-bg-blue-600 { background-color: #2563eb !important; }
        .tailwind-workflow-scope .tw-bg-green-50 { background-color: #f0fdf4 !important; }
        .tailwind-workflow-scope .tw-bg-green-500 { background-color: #22c55e !important; }
        .tailwind-workflow-scope .tw-bg-red-50 { background-color: #fef2f2 !important; }
        .tailwind-workflow-scope .tw-bg-red-500 { background-color: #ef4444 !important; }
        
        /* Text colors */
        .tailwind-workflow-scope .tw-text-white { color: #ffffff !important; }
        .tailwind-workflow-scope .tw-text-gray-500 { color: #6b7280 !important; }
        .tailwind-workflow-scope .tw-text-gray-600 { color: #4b5563 !important; }
        .tailwind-workflow-scope .tw-text-gray-700 { color: #374151 !important; }
        .tailwind-workflow-scope .tw-text-gray-800 { color: #1f2937 !important; }
        .tailwind-workflow-scope .tw-text-gray-900 { color: #111827 !important; }
        .tailwind-workflow-scope .tw-text-blue-600 { color: #2563eb !important; }
        .tailwind-workflow-scope .tw-text-blue-700 { color: #1d4ed8 !important; }
        .tailwind-workflow-scope .tw-text-green-600 { color: #16a34a !important; }
        .tailwind-workflow-scope .tw-text-red-600 { color: #dc2626 !important; }
        
        /* Typography */
        .tailwind-workflow-scope .tw-text-xs { font-size: 0.75rem !important; line-height: 1rem !important; }
        .tailwind-workflow-scope .tw-text-sm { font-size: 0.875rem !important; line-height: 1.25rem !important; }
        .tailwind-workflow-scope .tw-text-base { font-size: 1rem !important; line-height: 1.5rem !important; }
        .tailwind-workflow-scope .tw-text-lg { font-size: 1.125rem !important; line-height: 1.75rem !important; }
        .tailwind-workflow-scope .tw-text-xl { font-size: 1.25rem !important; line-height: 1.75rem !important; }
        .tailwind-workflow-scope .tw-text-2xl { font-size: 1.5rem !important; line-height: 2rem !important; }
        .tailwind-workflow-scope .tw-font-normal { font-weight: 400 !important; }
        .tailwind-workflow-scope .tw-font-medium { font-weight: 500 !important; }
        .tailwind-workflow-scope .tw-font-semibold { font-weight: 600 !important; }
        .tailwind-workflow-scope .tw-font-bold { font-weight: 700 !important; }
        .tailwind-workflow-scope .tw-text-left { text-align: left !important; }
        .tailwind-workflow-scope .tw-text-center { text-align: center !important; }
        .tailwind-workflow-scope .tw-text-right { text-align: right !important; }
        
        /* Borders */
        .tailwind-workflow-scope .tw-border { border-width: 1px !important; border-style: solid !important; border-color: #e5e7eb !important; }
        .tailwind-workflow-scope .tw-border-0 { border-width: 0 !important; }
        .tailwind-workflow-scope .tw-border-2 { border-width: 2px !important; border-style: solid !important; }
        .tailwind-workflow-scope .tw-border-gray-200 { border-color: #e5e7eb !important; }
        .tailwind-workflow-scope .tw-border-gray-300 { border-color: #d1d5db !important; }
        .tailwind-workflow-scope .tw-border-blue-500 { border-color: #3b82f6 !important; }
        .tailwind-workflow-scope .tw-rounded { border-radius: 0.25rem !important; }
        .tailwind-workflow-scope .tw-rounded-md { border-radius: 0.375rem !important; }
        .tailwind-workflow-scope .tw-rounded-lg { border-radius: 0.5rem !important; }
        .tailwind-workflow-scope .tw-rounded-full { border-radius: 9999px !important; }
        
        /* Shadows */
        .tailwind-workflow-scope .tw-shadow { box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) !important; }
        .tailwind-workflow-scope .tw-shadow-md { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) !important; }
        .tailwind-workflow-scope .tw-shadow-lg { box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) !important; }
        
        /* Position */
        .tailwind-workflow-scope .tw-relative { position: relative !important; }
        .tailwind-workflow-scope .tw-absolute { position: absolute !important; }
        .tailwind-workflow-scope .tw-fixed { position: fixed !important; }
        .tailwind-workflow-scope .tw-top-0 { top: 0 !important; }
        .tailwind-workflow-scope .tw-right-0 { right: 0 !important; }
        .tailwind-workflow-scope .tw-bottom-0 { bottom: 0 !important; }
        .tailwind-workflow-scope .tw-left-0 { left: 0 !important; }
        
        /* Cursor */
        .tailwind-workflow-scope .tw-cursor-pointer { cursor: pointer !important; }
        .tailwind-workflow-scope .tw-cursor-not-allowed { cursor: not-allowed !important; }
        
        /* Hover effects */
        .tailwind-workflow-scope .tw-hover-bg-gray-50:hover { background-color: #f9fafb !important; }
        .tailwind-workflow-scope .tw-hover-bg-blue-600:hover { background-color: #2563eb !important; }
        .tailwind-workflow-scope .tw-hover-text-blue-700:hover { color: #1d4ed8 !important; }
        
        /* Transitions */
        .tailwind-workflow-scope .tw-transition { transition-property: all !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-workflow-scope .tw-transition-colors { transition-property: color, background-color, border-color !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        
        /* Overflow */
        .tailwind-workflow-scope .tw-overflow-hidden { overflow: hidden !important; }
        .tailwind-workflow-scope .tw-overflow-auto { overflow: auto !important; }
      `}</style>
      {children}
    </div>
  );
};

export default TailwindWrapper;
