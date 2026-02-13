import React, { useState } from 'react'
import Wireless from './Wireless'
import Settings from './Settings'
import Header from './Header'
import { optionsData } from '../lib/optionsData'
const Dashboard = ({ selectedDevice }) => {
    const [settings, setSettings] = useState({
        resolution: 'Default',
        bitrate: 'Default',
        audio: 'auto'
    })
    const [scrcpyOptions, setScrcpyOptions] = useState(optionsData)

    const updateSettings = (newSettings) => {
        setSettings(prev => ({ ...prev, ...newSettings }))
    }

    const updateScrcpyOptions = (options) => {
        setScrcpyOptions(options)
    }

    return (
        <div className='flex-1 p-3 sm:p-4 md:p-5 lg:p-6 overflow-y-auto w-full md:w-3/4'>
            <Header selectedDevice={selectedDevice} scrcpyOptions={scrcpyOptions} settings={settings} />

            <div className='grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mt-6'>
                <div className='md:col-start-1'>
                    <Wireless />
                </div>

                <div className='md:col-start-2 md:row-start-1 md:row-span-3'>
                    <Settings
                        settings={settings}
                        onSettingsChange={updateSettings}
                        scrcpyOptions={scrcpyOptions}
                        onScrcpyOptionsChange={updateScrcpyOptions}
                    />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
