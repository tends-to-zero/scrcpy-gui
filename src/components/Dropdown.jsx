import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const Dropdown = ({ label, value, options, onChange, capitalize = false }) => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {label && (
                <div className='flex justify-between items-center mb-2'>
                    <label className='text-sm font-medium text-gray-300'>{label}</label>
                    <span className={`text-primary text-xs font-semibold px-2 py-0.5 bg-primary/10 rounded-full ${capitalize ? 'capitalize' : ''}`}>
                        {value}
                    </span>
                </div>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between bg-background hover:bg-background/80 text-white rounded-lg px-3 py-2.5 text-sm font-medium border transition-all duration-200 ${isOpen ? 'border-primary shadow-[0_0_0_1px_rgba(59,130,246,0.5)]' : 'border-foreground/20 hover:border-primary/50'}`}
            >
                <span className={capitalize ? 'capitalize' : ''}>{value}</span>
                <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="absolute left-0 right-0 mt-2 py-1.5 bg-foreground border border-foreground/30 rounded-lg shadow-2xl z-50 max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                    {options.map((option) => (
                        <button
                            key={option}
                            type="button"
                            onClick={() => {
                                onChange(option)
                                setIsOpen(false)
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 ${value === option ? 'bg-primary text-white font-medium' : 'text-gray-300 hover:bg-primary/10 hover:text-white'}`}
                        >
                            <span className={capitalize ? 'capitalize' : ''}>{option}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Dropdown
