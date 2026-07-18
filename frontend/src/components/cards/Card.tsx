import React from 'react'

interface CardProps {
    title?: string
    children: React.ReactNode
    className?: string
}

export function Card({ title, children, className = '' }: CardProps) {
    return (
        <div className={`tw-bg-white tw-rounded-lg tw-shadow tw-p-4 ${className}`}>
            {title && <h3 className="tw-text-lg tw-font-semibold tw-mb-2">{title}</h3>}
            {children}
        </div>
    )
}