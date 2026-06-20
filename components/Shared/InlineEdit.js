'use client';
import { useState, useRef, useEffect } from 'react';
import { Pencil, Check, X, Sparkles, Loader2 } from 'lucide-react';

export default function InlineEdit({
  value,
  onSave,
  multiline = false,
  placeholder = 'Click to edit',
  className = '',
  aiImprove = null,        // Function: (text) => improved text
  aiContext = {},          // Context for AI
}) {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value || '');
  const [isMobile, setIsMobile] = useState(false);
  const [improving, setImproving] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => setTempValue(value || ''), [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      if (!isMobile) inputRef.current.select();
    }
  }, [editing, isMobile]);

  const handleSave = () => {
    if (tempValue !== value) onSave(tempValue);
    setEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value || '');
    setEditing(false);
  };

  const handleAIImprove = async (e) => {
    e.stopPropagation();
    if (!aiImprove || !value) return;
    setImproving(true);
    try {
      const improved = await aiImprove(value, aiContext);
      if (improved) onSave(improved);
    } catch (err) {
      alert('AI Improve failed: ' + err.message);
    } finally {
      setImproving(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) { e.preventDefault(); handleSave(); }
    if (e.key === 'Enter' && multiline && (e.ctrlKey || e.metaKey)) { e.preventDefault(); handleSave(); }
    if (e.key === 'Escape') handleCancel();
  };

  if (editing) {
    const InputTag = multiline ? 'textarea' : 'input';
    
    if (isMobile) {
      return (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={handleCancel} />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-zinc-900 rounded-t-2xl shadow-2xl p-4 animate-slide-up">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Edit Content</h3>
              <button onClick={handleCancel} className="p-2 hover:bg-zinc-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <InputTag
              ref={inputRef}
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={multiline ? 5 : undefined}
              className="w-full px-3 py-3 border-2 border-blue-500 rounded-lg bg-white dark:bg-zinc-800 text-base focus:outline-none"
              placeholder={placeholder}
            />
            <div className="flex gap-2 mt-3">
              <button onClick={handleCancel} className="flex-1 py-3 border rounded-lg">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-3 bg-blue-500 text-white rounded-lg">Save</button>
            </div>
          </div>
        </>
      );
    }
    
    return (
      <span className="inline-flex items-start gap-1 w-full">
        <InputTag
          ref={inputRef}
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          rows={multiline ? 3 : undefined}
          className={`flex-1 px-2 py-1 border-2 border-blue-500 rounded bg-white text-black text-sm focus:outline-none ${className}`}
          placeholder={placeholder}
        />
        <button onMouseDown={(e) => e.preventDefault()} onClick={handleSave} className="p-1 bg-green-500 text-white rounded">
          <Check className="w-3 h-3" />
        </button>
        <button onMouseDown={(e) => e.preventDefault()} onClick={handleCancel} className="p-1 bg-red-500 text-white rounded">
          <X className="w-3 h-3" />
        </button>
      </span>
    );
  }

  return (
    <span className="group relative inline-block">
      <span
        onClick={() => setEditing(true)}
        className={`cursor-text rounded px-1 -mx-1 transition hover:bg-blue-50 hover:ring-2 hover:ring-blue-300 ${className}`}
      >
        {value || <span className="text-gray-400 italic">{placeholder}</span>}
      </span>
      
      {/* Action Buttons (visible on hover) */}
      <span className="inline-flex items-center gap-1 ml-1 opacity-0 group-hover:opacity-100 transition">
        <button
          onClick={() => setEditing(true)}
          className="p-1 hover:bg-blue-100 rounded text-blue-600"
          title="Edit"
        >
          <Pencil className="w-3 h-3" />
        </button>
        
        {aiImprove && value && (
          <button
            onClick={handleAIImprove}
            disabled={improving}
            className="p-1 hover:bg-purple-100 rounded text-purple-600 disabled:opacity-50"
            title="AI Improve"
          >
            {improving ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
          </button>
        )}
      </span>
    </span>
  );
}