import { Settings2 } from 'lucide-react'
import React from 'react'
import Dropdown from './Dropdonw'

const Settings = () => {
    return (
        <div className='w-full bg-foreground rounded-lg p-4'>
            <div className='flex gap-3 items-center mb-5'>
                <Settings2 size={20} color='blue' />
                <h1 className='text-lg sm:text-xl font-semibold'>Settings</h1>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                <div>
                    <div className='flex justify-between items-center mb-2'>
                        <h1 className='text-sm font-medium'>Resolution</h1>
                        <h1 className='text-primary text-sm font-semibold'>1080p</h1>
                    </div>
                     <Dropdown />
                </div>
                <div>
                    <h1 className='text-sm font-medium'>Placeholder</h1>
                </div>
            </div>
        </div>
    )
}

export default Settings
