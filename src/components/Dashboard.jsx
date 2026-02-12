import { Play, Save } from 'lucide-react'
import React from 'react'
import Wireless from './Wireless'
import Settings from './Settings'
import Header from './Header'

const Dashboard = ({ selectedDevice }) => {
    return (
        <div className='flex-1 p-3 sm:p-4 md:p-5 lg:p-6 overflow-y-auto w-full md:w-3/4'>
            <Header selectedDevice={selectedDevice} />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 mt-6'>
                <div className='md:col-span-1'>
                    <Wireless />
                </div>
                <div className='md:col-span-1 lg:col-span-2'>
                    <Settings />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
