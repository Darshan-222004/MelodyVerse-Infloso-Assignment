import { useEffect } from 'react'

/**
 * Custom hook for keyboard shortcuts
 * @param {string} key - The key to listen for
 * @param {Function} callback - Function to execute when shortcut is triggered
 * @param {Object} options - Additional options
 */
export const useKeyboardShortcut = (key, callback, options = {}) => {
  const {
    ctrlKey = true,
    metaKey = true,
    altKey = false,
    shiftKey = false,
    preventDefault = true
  } = options

  useEffect(() => {
    /**
     * Handles keydown events and triggers callback if shortcut matches
     * @param {KeyboardEvent} event - Keyboard event
     */
    const handleKeyPress = (event) => {
      // Check if the pressed key matches and modifier keys match
      if (event.key.toLowerCase() === key.toLowerCase() &&
          event.ctrlKey === ctrlKey &&
          event.metaKey === metaKey &&
          event.altKey === altKey &&
          event.shiftKey === shiftKey) {
        
        if (preventDefault) {
          event.preventDefault()
        }
        
        console.log(`⌨️ Keyboard shortcut triggered: ${key}`)
        callback()
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress)
    }
  }, [key, callback, ctrlKey, metaKey, altKey, shiftKey, preventDefault])
}