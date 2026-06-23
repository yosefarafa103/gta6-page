import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react'
const PopupWrapper = ({ children, classname }: { children: React.ReactNode, classname?: HTMLAttributes<HTMLDivElement>; }) => {
    return (
        <div className={cn('fixed top-25 left-1/2 -translate-x-1/2 border-2 border-solid border-[#7A3084] w-[70%] p-5 bg-black', classname)}>
            {children}
        </div>
    )
}

export default PopupWrapper
