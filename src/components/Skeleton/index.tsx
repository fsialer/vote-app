import React from 'react';

type SkeletonProps = {
    className?: string;
    width?: string | number;
    height?: string | number;
    variant?: 'text' | 'circular' | 'rectangular';
};

const Skeleton: React.FC<SkeletonProps> = ({
    className = '',
    width,
    height,
    variant = 'rectangular'
}) => {
    const baseClasses = 'bg-gray-200 animate-pulse';

    const getVariantClasses = () => {
        switch (variant) {
            case 'text':
                return 'rounded h-4 w-full';
            case 'circular':
                return 'rounded-full';
            case 'rectangular':
            default:
                return 'rounded-md';
        }
    };

    const styles: React.CSSProperties = {
        width: width,
        height: height,
    };

    return (
        <div
            className={`${baseClasses} ${getVariantClasses()} ${className}`}
            style={styles}
        />
    );
};

export default Skeleton;
