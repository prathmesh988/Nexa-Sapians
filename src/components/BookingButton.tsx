'use client';

import React, { useEffect } from 'react';
import { NEXA_CONFIG } from '@/config/nexa';

interface BookingButtonProps {
  className?: string;
  children?: React.ReactNode;
  label?: string;
}

export default function BookingButton({
  className = '',
  children,
  label = 'Book a free consultation',
}: BookingButtonProps) {
  const url = NEXA_CONFIG.BOOKING_URL?.trim();

  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && !url) {
      console.warn('Nexa Sapiens: BOOKING_URL is empty in NEXA_CONFIG.');
    }
  }, [url]);

  if (!url) {
    return (
      <span
        className={`cursor-not-allowed select-none ${className}`}
        aria-disabled="true"
        title="Booking link coming soon"
      >
        Booking link coming soon
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-booking-btn
      className={className}
    >
      {children || <span>{label}</span>}
    </a>
  );
}

