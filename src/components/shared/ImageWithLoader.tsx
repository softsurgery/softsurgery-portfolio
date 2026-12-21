'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Spinner } from './Spinner'

export interface ImageWithLoaderProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string
  spinnerSize?: 'small' | 'medium' | 'large'
}

/**
 * Renders an <img> with a centered loading Spinner until the image finishes loading (or errors).
 */
export function ImageWithLoader({
  src,
  alt = '',
  className,
  containerClassName,
  spinnerSize = 'medium',
  onLoad,
  onError,
  ...props
}: ImageWithLoaderProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete) {
      setIsLoading(false)
    } else {
      setIsLoading(true)
    }
  }, [src])

  return (
    <div className={cn('relative', containerClassName)}>
      {isLoading && (
        <Spinner
          size={spinnerSize}
          className="pointer-events-none absolute inset-0 z-10"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={(e) => {
          setIsLoading(false)
          onLoad?.(e)
        }}
        onError={(e) => {
          setIsLoading(false)
          onError?.(e)
        }}
        className={cn('transition-opacity duration-300', className, isLoading && 'opacity-0')}
        {...props}
      />
    </div>
  )
}
