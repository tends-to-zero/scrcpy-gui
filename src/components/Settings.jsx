import { Settings2, Sliders } from 'lucide-react'
import React from 'react'
import Option from './Option'
import Dropdown from './Dropdown'

const Settings = ({ settings = {}, onSettingsChange, scrcpyOptions = [], onScrcpyOptionsChange }) => {
    const {
        resolution = 'Default',
        bitrate = 'Default',
        audio = 'auto'
    } = settings

    const handleSettingChange = (key, value) => {
        onSettingsChange?.({ [key]: value })
    }

    const handleToggle = (id, newValue = null) => {
        const updatedOptions = scrcpyOptions.map(opt => {
            if (opt.id === id) {
                if (opt.type === 'select' || opt.type === 'dropdown') {
                    return { ...opt, value: newValue }
                } else {
                    return { ...opt, enabled: !opt.enabled }
                }
            }
            return opt
        })
        onScrcpyOptionsChange?.(updatedOptions)
    }

    const resolutions = ['Default', '360p', '720p', '1080p', '1440p', '2K', '4K']
    const bitrates = ['Default', '2M', '4M', '6M', '8M', '10M', '12M', '16M', '20M']
    const audioOptions = ['auto', 'enabled', 'disabled', 'output', 'playback', 'mic', 'mic-camcorder', 'voice-call']

    return (
        <div className='w-full bg-foreground rounded-lg p-4 space-y-6'>
            {/* Basic Settings Section */}
            <div>
                <div className='flex gap-3 items-center mb-5'>
                    <Settings2 size={20} color='blue' />
                    <h1 className='text-lg sm:text-xl font-semibold'>Basic Settings</h1>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    {/* Resolution */}
                    <Dropdown label="Resolution" value={resolution} options={resolutions} onChange={(val) => handleSettingChange('resolution', val)} />

                    {/* Bitrate */}
                    <Dropdown label="Bitrate" value={bitrate} options={bitrates} onChange={(val) => handleSettingChange('bitrate', val)} />

                    {/* Audio Source */}
                    <Dropdown label="Audio Source" value={audio} options={audioOptions} onChange={(val) => handleSettingChange('audio', val)} capitalize />

                    {/* Info Panel */}
                    <div className='bg-background rounded-lg p-3'>
                        <p className='text-xs text-text-secondary leading-relaxed'>
                            <span className='text-primary font-semibold'>Tip:</span> Higher bitrate = better quality. Audio source sets playback/record modes.
                        </p>
                    </div>
                </div>
            </div>


            {/* Behaviour/Toggles Section */}
            <div>
                <div className='flex gap-3 items-center mb-5'>
                    <Sliders size={20} color='green' />
                    <h1 className='text-lg sm:text-xl font-semibold'>Advanced Options</h1>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    {scrcpyOptions.map(option => (
                        <Option
                            key={option.id}
                            id={option.id}
                            label={option.label}
                            flag={option.flag}
                            description={option.description}
                            type={option.type}
                            enabled={option.enabled || false}
                            value={option.value}
                            options={option.options}
                            onToggle={handleToggle}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Settings;
